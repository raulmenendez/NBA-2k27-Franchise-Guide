import { HISTORICAL_RETIREMENTS } from '../data/era';
import { HISTORICAL_TRADES } from '../data/era';
import { PLAYER_MAP, PLAYERS_DATABASE } from '../data/era';
import { ERA, SEASONS, TEAMS } from '../data/era';
import {
  DepartedPlayerEntry,
  LeagueLedgerState,
  Player,
  RetiredPlayerEntry,
  RosterPlayerEntry,
  SeasonId,
  TeamRosterSnapshot,
} from '../types/nba';

// Season order for the active era (recomputed per call: the era can change at runtime).
function seasonIndex(season: SeasonId): number {
  const idx = SEASONS.findIndex((s) => s.id === season);
  return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
}

export function isSeasonIncluded(entrySeason: SeasonId, activeSeason: SeasonId): boolean {
  return seasonIndex(entrySeason) <= seasonIndex(activeSeason);
}

export function isTeamActiveInSeason(teamId: string, activeSeason: SeasonId): boolean {
  const team = TEAMS.find((t) => t.id === teamId);
  if (!team) return false;
  if (!team.expansionSeason) return true;
  return isSeasonIncluded(team.expansionSeason, activeSeason);
}

export function resolvePlayer(
  playerId: string,
  customPlayers?: Player[]
): Player | undefined {
  if (PLAYER_MAP[playerId]) return PLAYER_MAP[playerId];
  return customPlayers?.find((p) => p.id === playerId);
}

/**
 * Computes the live league rosters without ever mutating the active era's immutable 2K27 baseline.
 * Starts from the era's Opening Night rosters (plus any custom roster players added by the user),
 * adds draftees up through `activeSeason`, applies all executed historical + custom trades,
 * and removes players retired via the Historical Retirement Queue or manual team retirement.
 */
export function computeLeagueRosters(
  state: LeagueLedgerState,
  mode: 'live' | 'baseline-2k27' = 'live'
): Record<string, TeamRosterSnapshot> {
  const customPlayers = state.customPlayers ?? [];
  const allPlayers: Player[] = [...PLAYERS_DATABASE, ...customPlayers];
  const combinedPlayerMap: Record<string, Player> = {
    ...PLAYER_MAP,
    ...Object.fromEntries(customPlayers.map((p) => [p.id, p])),
  };

  const snapshots: Record<string, TeamRosterSnapshot> = {};

  for (const team of TEAMS) {
    snapshots[team.id] = {
      team,
      activePlayers: [],
      departedPlayers: [],
      retiredPlayers: [],
      draftPicksAcquired: [],
    };
  }

  const currentLocation: Record<
    string,
    {
      teamId: string;
      status: RosterPlayerEntry['status'];
      acquiredFromTeamId?: string;
      acquiredTradeTitle?: string;
      acquiredDate?: string;
    }
  > = {};

  for (const player of allPlayers) {
    if (mode === 'baseline-2k27') {
      if (player.entrySeason === ERA.startSeason) {
        currentLocation[player.id] = {
          teamId: player.originTeamId,
          status: 'original-2k27',
        };
      }
      continue;
    }

    const activeIdx = seasonIndex(state.activeSeason);
    const entryIdx = seasonIndex(player.entrySeason);
    const inSeason = entryIdx <= activeIdx;

    const movedInExecutedTrade =
      HISTORICAL_TRADES.some(
        (t) =>
          state.decisions[t.id] === 'executed' &&
          t.legs.some((leg) => leg.playersIn.includes(player.id))
      ) ||
      state.customTrades.some((ct) =>
        ct.legs.some((leg) => leg.playersIn.includes(player.id))
      );

    if (inSeason || movedInExecutedTrade) {
      currentLocation[player.id] = {
        teamId: player.originTeamId,
        status: player.entrySeason === ERA.startSeason ? 'original-2k27' : 'drafted-later',
      };
    }
  }

  if (mode === 'live') {
    type UnifiedTx = {
      sortDate: string;
      displayDate: string;
      title: string;
      legs: { receivingTeamId: string; playersIn: string[]; picksIn: string[] }[];
    };

    const transactions: UnifiedTx[] = [];

    for (const trade of HISTORICAL_TRADES) {
      if (state.decisions[trade.id] === 'executed') {
        transactions.push({
          sortDate: trade.date,
          displayDate: trade.displayDate,
          title: trade.title,
          legs: trade.legs,
        });
      }
    }

    for (const ct of state.customTrades) {
      transactions.push({
        sortDate: ct.createdAt,
        displayDate: ct.displayDate,
        title: ct.title,
        legs: ct.legs,
      });
    }

    transactions.sort((a, b) => a.sortDate.localeCompare(b.sortDate));

    for (const tx of transactions) {
      for (const leg of tx.legs) {
        const destSnap = snapshots[leg.receivingTeamId];
        if (!destSnap) continue;

        for (const pick of leg.picksIn) {
          destSnap.draftPicksAcquired.push(`${pick} (${tx.displayDate})`);
        }

        for (const playerId of leg.playersIn) {
          const player = combinedPlayerMap[playerId];
          if (!player) continue;

          const prev = currentLocation[playerId];
          const fromTeamId = prev ? prev.teamId : player.originTeamId;

          if (fromTeamId && fromTeamId !== leg.receivingTeamId && snapshots[fromTeamId]) {
            const existingDepIdx = snapshots[fromTeamId].departedPlayers.findIndex(
              (d) => d.player.id === playerId
            );
            const depEntry: DepartedPlayerEntry = {
              player,
              tradedToTeamId: leg.receivingTeamId,
              tradeTitle: tx.title,
              tradeDate: tx.displayDate,
            };
            if (existingDepIdx >= 0) {
              snapshots[fromTeamId].departedPlayers[existingDepIdx] = depEntry;
            } else {
              snapshots[fromTeamId].departedPlayers.push(depEntry);
            }
          }

          currentLocation[playerId] = {
            teamId: leg.receivingTeamId,
            status:
              player.entrySeason === ERA.startSeason && leg.receivingTeamId === player.originTeamId
                ? 'original-2k27'
                : 'acquired-via-trade',
            acquiredFromTeamId: fromTeamId,
            acquiredTradeTitle: tx.title,
            acquiredDate: tx.displayDate,
          };
        }
      }
    }

    // Apply executed Historical Retirements & Manual Team Retirements
    const retiredByPlayerId: Record<string, RetiredPlayerEntry> = {};

    for (const ret of HISTORICAL_RETIREMENTS) {
      if (state.retirementDecisions?.[ret.id] !== 'executed') continue;
      const player = combinedPlayerMap[ret.playerId];
      if (!player) continue;
      const liveLoc = currentLocation[ret.playerId];
      const retiredFromTeamId = liveLoc ? liveLoc.teamId : ret.teamId;
      retiredByPlayerId[ret.playerId] = {
        player,
        retiredFromTeamId,
        displayDate: ret.displayDate,
        season: ret.season,
        source: 'historical',
        historicalRetirementId: ret.id,
      };
    }

    for (const manual of Object.values(state.manualRetirements ?? {})) {
      const player = combinedPlayerMap[manual.playerId];
      if (!player) continue;
      const liveLoc = currentLocation[manual.playerId];
      const retiredFromTeamId = liveLoc ? liveLoc.teamId : manual.retiredFromTeamId;
      retiredByPlayerId[manual.playerId] = {
        player,
        retiredFromTeamId,
        displayDate: manual.displayDate,
        season: manual.season,
        source: 'manual',
      };
    }

    for (const [playerId, retEntry] of Object.entries(retiredByPlayerId)) {
      delete currentLocation[playerId];
      const snap = snapshots[retEntry.retiredFromTeamId];
      if (snap) {
        snap.retiredPlayers.push(retEntry);
      }
    }
  }

  const posRank: Record<string, number> = { PG: 1, SG: 2, SF: 3, PF: 4, C: 5 };
  for (const [playerId, loc] of Object.entries(currentLocation)) {
    const player = combinedPlayerMap[playerId];
    const snap = snapshots[loc.teamId];
    if (!player || !snap) continue;

    snap.activePlayers.push({
      player,
      status: loc.status,
      acquiredFromTeamId: loc.acquiredFromTeamId,
      acquiredTradeTitle: loc.acquiredTradeTitle,
      acquiredDate: loc.acquiredDate,
    });
  }

  for (const snap of Object.values(snapshots)) {
    snap.activePlayers.sort((a, b) => {
      const aStarter = a.player.isStarter ? 0 : 1;
      const bStarter = b.player.isStarter ? 0 : 1;
      if (aStarter !== bStarter) return aStarter - bStarter;
      const aRole = a.player.roleNote ? 0 : 1;
      const bRole = b.player.roleNote ? 0 : 1;
      if (aRole !== bRole) return aRole - bRole;
      return (posRank[a.player.pos] ?? 9) - (posRank[b.player.pos] ?? 9);
    });
  }

  return snapshots;
}
