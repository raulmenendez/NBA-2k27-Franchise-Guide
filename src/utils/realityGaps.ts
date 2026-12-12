import { FREE_AGENT_ID, HISTORICAL_SIGNINGS, HISTORICAL_TRADES } from '../data/era';
import { LeagueLedgerState, SeasonId, TeamRosterSnapshot } from '../types/nba';
import { realSeasonFor, RealRowComparison, RETIRED_LOCATION, TeamComparison } from './realRosters';

/**
 * Players each team moved out (or retired) in this season's moves you already made (historical or your own).
 * The real season totals still list them with that team, so they count as done there.
 * The 1992 offseason compares with the next season, so it has no mid-season moves.
 */
export function midSeasonDepartures(
  state: LeagueLedgerState,
  snapshots: Record<string, TeamRosterSnapshot>
): Record<string, Set<string>> {
  const season = state.activeSeason;
  const out: Record<string, Set<string>> = {};
  if (realSeasonFor(season) !== season) return out;
  const titles = new Set<string>([
    ...HISTORICAL_TRADES.filter((t) => t.season === season && state.decisions[t.id] === 'executed').map((t) => t.title),
    ...HISTORICAL_SIGNINGS.filter((s) => s.season === season && state.signingDecisions?.[s.id] === 'executed').map((s) => s.id),
    ...state.customTrades.filter((c) => c.season === season).map((c) => c.title),
    ...(state.rosterMoves ?? []).filter((m) => m.season === season).map((m) => m.id),
  ]);
  for (const [teamId, snap] of Object.entries(snapshots)) {
    out[teamId] = new Set([
      ...snap.departedPlayers.filter((d) => titles.has(d.tradeTitle)).map((d) => d.player.id),
      // Retired during this season (e.g. Isiah Thomas in 1993-94): he still played for them
      ...snap.retiredPlayers.filter((r) => r.season === season).map((r) => r.player.id),
    ]);
  }
  return out;
}

/** What you can do in the app to put a missing real player on his real team. */
export type GapAction =
  | { kind: 'trade'; tradeId: string; title: string }
  | { kind: 'signing'; signingId: string }
  | { kind: 'free-agent' }
  | { kind: 'retired' }
  | { kind: 'elsewhere'; teamId: string };

export interface RealityGap {
  teamId: string;
  row: RealRowComparison;
  action: GapAction;
}

/** Every tracked real player who is not where he should be, with the quickest fix. */
export function findRealityGaps(
  state: LeagueLedgerState,
  comparisons: Record<string, TeamComparison>
): RealityGap[] {
  const season = state.activeSeason;
  const gaps: RealityGap[] = [];
  for (const [teamId, cmp] of Object.entries(comparisons)) {
    for (const row of cmp.rows) {
      if (!row.player || row.onRoster || row.leftMidSeason) continue;
      const id = row.player.id;
      const trade = HISTORICAL_TRADES.find(
        (t) =>
          t.season === season &&
          !state.decisions[t.id] &&
          t.legs.some((l) => l.receivingTeamId === teamId && l.playersIn.includes(id))
      );
      const signing = HISTORICAL_SIGNINGS.find(
        (s) => s.season === season && !state.signingDecisions?.[s.id] && s.playerId === id && s.toTeamId === teamId
      );
      const where = row.liveTeamId;
      const action: GapAction = trade
        ? { kind: 'trade', tradeId: trade.id, title: trade.title }
        : signing
          ? { kind: 'signing', signingId: signing.id }
          : where === RETIRED_LOCATION
            ? { kind: 'retired' }
            : !where || where === FREE_AGENT_ID
              ? { kind: 'free-agent' }
              : { kind: 'elsewhere', teamId: where };
      gaps.push({ teamId, row, action });
    }
  }
  // Starters first, then by team
  return gaps.sort((a, b) => Number(b.row.isStarter) - Number(a.row.isStarter) || a.teamId.localeCompare(b.teamId));
}
