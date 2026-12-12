import { useMemo } from 'react';
import { ERA, PLAYERS_DATABASE } from '../data/era';
import { LeagueLedgerState, TeamRosterSnapshot } from '../types/nba';
import { buildNameIndex, compareTeam, realSeasonFor, RETIRED_LOCATION, TeamComparison, useRealRosters } from '../utils/realRosters';
import { findRealityGaps, midSeasonDepartures } from '../utils/realityGaps';

/**
 * How close your live league is to the real NBA in the active season: per-team comparisons,
 * the gaps that keep it from 100%, and the league-wide percentage.
 */
export function useLeagueReality(state: LeagueLedgerState, liveRosters: Record<string, TeamRosterSnapshot>) {
  const realData = useRealRosters(ERA.id);
  const realTeams = realData?.seasons[realSeasonFor(state.activeSeason)];

  const realComparisons = useMemo(() => {
    const out: Record<string, TeamComparison> = {};
    if (!realTeams) return out;
    const index = buildNameIndex([...PLAYERS_DATABASE, ...(state.customPlayers ?? [])]);
    const locations: Record<string, string> = {};
    for (const snap of Object.values(liveRosters)) {
      for (const r of snap.retiredPlayers) locations[r.player.id] = RETIRED_LOCATION;
    }
    for (const [teamId, snap] of Object.entries(liveRosters)) {
      for (const e of snap.activePlayers) locations[e.player.id] = teamId;
    }
    const departures = midSeasonDepartures(state, liveRosters);
    for (const [teamId, snap] of Object.entries(liveRosters)) {
      const real = realTeams[teamId];
      if (!real) continue;
      out[teamId] = compareTeam(
        real,
        new Set(snap.activePlayers.map((e) => e.player.id)),
        index,
        locations,
        departures[teamId]
      );
    }
    return out;
  }, [realTeams, liveRosters, state]);

  // What keeps your league from 100% real, and what already counts because it left mid-season
  const realityGaps = useMemo(() => findRealityGaps(state, realComparisons), [state, realComparisons]);

  // League-wide closeness to the real season (only players the app tracks count)
  const leagueReality = useMemo(() => {
    const all = Object.values(realComparisons);
    const starters = all.reduce((n, c) => n + c.startersOnRoster, 0);
    const startersOf = all.reduce((n, c) => n + c.startersTracked, 0);
    const rotation = all.reduce((n, c) => n + c.rotationOnRoster, 0);
    const rotationOf = all.reduce((n, c) => n + c.rotationTracked, 0);
    if (!startersOf) return null;
    return {
      starters,
      startersOf,
      rotation,
      rotationOf,
      // Rotation already includes the starters, so starters weigh double and bench moves still count
      // Floor: 100% only when every tracked player matches
      pct: Math.floor(((starters + rotation) / (startersOf + rotationOf)) * 100),
      pending: realityGaps.length,
    };
  }, [realComparisons, realityGaps]);

  return { realData, realTeams, realComparisons, realityGaps, leagueReality };
}
