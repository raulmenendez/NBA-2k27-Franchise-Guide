import { ArrowLeftRight, LayoutGrid, List, Lock, Plus, RotateCcw, Trash2, UserMinus, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SEASONS, TEAM_MAP, TEAMS_1992 } from '../data/teams1992';
import { Division, LeagueLedgerState, Player, RetiredPlayerEntry } from '../types/nba';
import { computeLeagueRosters, isTeamActiveInSeason } from '../utils/rosterEngine';
import { TeamCrest } from './TeamCrest';

interface LeagueRostersViewProps {
  state: LeagueLedgerState;
  initialTeamId?: string;
  onInitiateTradeForPlayer: (teamId: string, playerId: string) => void;
  onJumpToTeamTrades: (teamId: string) => void;
  onAddCustomPlayer: (player: Player) => void;
  onRemoveCustomPlayer: (playerId: string) => void;
  onManualRetirePlayer: (playerId: string, teamId: string) => void;
  onRestoreRetiredPlayer: (entry: RetiredPlayerEntry) => void;
}

const DIVISIONS: { division: Division; conference: 'East' | 'West' }[] = [
  { division: 'Atlantic', conference: 'East' },
  { division: 'Central', conference: 'East' },
  { division: 'Midwest', conference: 'West' },
  { division: 'Pacific', conference: 'West' },
];

export function LeagueRostersView({
  state,
  initialTeamId,
  onInitiateTradeForPlayer,
  onJumpToTeamTrades,
  onAddCustomPlayer,
  onRemoveCustomPlayer,
  onManualRetirePlayer,
  onRestoreRetiredPlayer,
}: LeagueRostersViewProps) {
  const [selectedTeamId, setSelectedTeamId] = useState<string>(
    initialTeamId && initialTeamId !== 'ALL' ? initialTeamId : 'CHI'
  );
  const [rosterViewMode, setRosterViewMode] = useState<'baseline-2k27' | 'live'>(
    'baseline-2k27'
  );
  const [layoutMode, setLayoutMode] = useState<'all-teams' | 'single-team'>(
    'all-teams'
  );

  // Add Custom Player modal state
  const [addPlayerOpen, setAddPlayerOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPos, setNewPos] = useState<Player['pos']>('SG');
  const [newJersey, setNewJersey] = useState('0');
  const [newRoleNote, setNewRoleNote] = useState('');
  const [newIsStarter, setNewIsStarter] = useState(false);
  const [formError, setFormError] = useState('');

  const liveRosters = useMemo(
    () => computeLeagueRosters(state, 'live'),
    [state]
  );
  const baselineRosters = useMemo(
    () => computeLeagueRosters(state, 'baseline-2k27'),
    [state]
  );

  const activeRosters =
    rosterViewMode === 'live' ? liveRosters : baselineRosters;
  const selectedSnapshot = activeRosters[selectedTeamId] ?? activeRosters['CHI'];
  const currentSeasonMeta = SEASONS.find((s) => s.id === state.activeSeason);

  const visibleTeams = useMemo(
    () =>
      TEAMS_1992.filter((t) =>
        rosterViewMode === 'baseline-2k27'
          ? !t.expansionSeason
          : isTeamActiveInSeason(t.id, state.activeSeason)
      ),
    [rosterViewMode, state.activeSeason]
  );

  const customPlayerIds = useMemo(
    () => new Set((state.customPlayers ?? []).map((p) => p.id)),
    [state.customPlayers]
  );

  const handleCreatePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setFormError('Enter a player name.');
      return;
    }

    const player: Player = {
      id: `custom-player-${Date.now()}`,
      name: trimmed,
      pos: newPos,
      jersey: newJersey.trim() || '0',
      originTeamId: selectedTeamId,
      entrySeason: rosterViewMode === 'baseline-2k27' ? '1991-92' : state.activeSeason,
      isStarter: newIsStarter,
      roleNote: newRoleNote.trim() || 'Custom Roster Addition',
    };

    onAddCustomPlayer(player);
    setNewName('');
    setNewJersey('0');
    setNewRoleNote('');
    setNewIsStarter(false);
    setFormError('');
    setAddPlayerOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">
            {rosterViewMode === 'baseline-2k27'
              ? 'NBA 2K27 Custom 1991–92 Start · Full Stars Included (27 Teams)'
              : `${currentSeasonMeta?.label} · Live Simulated League`}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {rosterViewMode === 'baseline-2k27'
              ? '2K27 Jordan Era Starting Rosters'
              : 'Live Simulated League Rosters'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            {rosterViewMode === 'baseline-2k27'
              ? 'All 27 teams with Barkley on Philadelphia, Reggie Miller on Indiana, Bird on Boston, and Magic on Los Angeles. Locked as your starting baseline.'
              : 'Your current league rosters reflecting every trade and retirement executed in the ledger.'}
          </p>
        </div>

        {/* Mode + Layout Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => setRosterViewMode('baseline-2k27')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rosterViewMode === 'baseline-2k27'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>2K27 Start (1991–92)</span>
            </button>
            <button
              type="button"
              onClick={() => setRosterViewMode('live')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rosterViewMode === 'live'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Live Simulated
            </button>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => setLayoutMode('all-teams')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layoutMode === 'all-teams'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Teams</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('single-team')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layoutMode === 'single-team'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Team Detail</span>
            </button>
          </div>
        </div>
      </div>

      {/* ALL 27 TEAMS OVERVIEW GRID */}
      {layoutMode === 'all-teams' ? (
        <div className="space-y-8">
          {DIVISIONS.map(({ division, conference }) => {
            const divTeams = visibleTeams.filter((t) => t.division === division);
            return (
              <section key={division} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    {conference}ern Conference · {division} Division
                  </h2>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {divTeams.length} teams
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {divTeams.map((team) => {
                    const snap = activeRosters[team.id];
                    const players = snap?.activePlayers ?? [];
                    const starters =
                      rosterViewMode === 'baseline-2k27'
                        ? players.filter((p) => p.player.isStarter)
                        : players.slice(0, 5);
                    const bench =
                      rosterViewMode === 'baseline-2k27'
                        ? players.filter((p) => !p.player.isStarter)
                        : players.slice(5);

                    return (
                      <article
                        key={team.id}
                        className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between"
                      >
                        <div>
                          {/* Team Header */}
                          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <TeamCrest teamId={team.id} size="md" />
                              <div className="min-w-0">
                                <h3 className="font-display text-sm font-bold text-slate-900 truncate">
                                  {team.city} {team.name}
                                </h3>
                                <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                                  {players.length} players
                                  {rosterViewMode === 'live' && (snap?.retiredPlayers.length ?? 0) > 0
                                    ? ` · ${snap?.retiredPlayers.length} retired`
                                    : ''}
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setSelectedTeamId(team.id);
                                setLayoutMode('single-team');
                              }}
                              className="text-xs font-medium text-red-700 hover:text-red-800 whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Inspect
                            </button>
                          </div>

                          {/* Starting 5 */}
                          <div className="mt-3 space-y-1.5">
                            <div className="text-[11px] font-semibold text-slate-500 tracking-wide">
                              {rosterViewMode === 'baseline-2k27'
                                ? 'Starting 5'
                                : 'Top 5 / Core'}
                            </div>
                            <ul className="space-y-1 text-xs">
                              {starters.map((entry) => (
                                <li
                                  key={entry.player.id}
                                  className="flex items-baseline justify-between gap-2"
                                >
                                  <span className="font-medium text-slate-900 truncate">
                                    {entry.player.name}
                                  </span>
                                  <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                                    {entry.player.pos} · #{entry.player.jersey}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Bench */}
                          {bench.length > 0 && (
                            <div className="mt-3 pt-2.5 border-t border-slate-100">
                              <div className="text-[11px] font-semibold text-slate-500 tracking-wide mb-1">
                                Bench Rotation
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {bench
                                  .map(
                                    (b) =>
                                      `${b.player.name} (${b.player.pos})`
                                  )
                                  .join(', ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <>
          {/* Single-Team Selector Matrix */}
          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DIVISIONS.map(({ division, conference }) => {
                const divTeams = visibleTeams.filter(
                  (t) => t.division === division
                );
                return (
                  <div key={division}>
                    <div className="text-xs font-semibold text-slate-500 mb-2.5 pb-1.5 border-b border-slate-100 flex items-center justify-between">
                      <span>
                        {conference} · {division}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {divTeams.length}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {divTeams.map((team) => {
                        const isSelected = team.id === selectedTeamId;
                        const snap = activeRosters[team.id];
                        const acquiredCount =
                          rosterViewMode === 'live'
                            ? snap?.activePlayers.filter(
                                (p) => p.status === 'acquired-via-trade'
                              ).length ?? 0
                            : 0;

                        return (
                          <button
                            key={team.id}
                            type="button"
                            onClick={() => setSelectedTeamId(team.id)}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded text-left text-xs transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-slate-900 text-white font-medium'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <TeamCrest teamId={team.id} size="sm" />
                              <span className="truncate">
                                {team.city} {team.name}
                              </span>
                            </span>
                            {acquiredCount > 0 && (
                              <span
                                className={`font-mono text-[11px] tabular-nums ml-2 shrink-0 ${
                                  isSelected
                                    ? 'text-emerald-300'
                                    : 'text-emerald-700'
                                }`}
                              >
                                +{acquiredCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Franchise Roster Table */}
          {selectedSnapshot && (
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <TeamCrest teamId={selectedSnapshot.team.id} size="lg" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {selectedSnapshot.team.city} {selectedSnapshot.team.name}
                    </h2>
                    <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>{selectedSnapshot.team.conference}ern Conference</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedSnapshot.team.division} Division</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {selectedSnapshot.activePlayers.length} tracked players
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setAddPlayerOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Custom Player</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToTeamTrades(selectedSnapshot.team.id)}
                    className="px-3.5 py-2 min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
                  >
                    View Franchise Trades
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500 tracking-wide">
                      <th className="py-2.5 pl-5 pr-3 w-14">No.</th>
                      <th className="py-2.5 px-3">Player</th>
                      <th className="py-2.5 px-3 w-16">Pos</th>
                      <th className="py-2.5 px-3 w-24">Unit</th>
                      <th className="py-2.5 px-3">Origin</th>
                      <th className="py-2.5 px-3">Role / Acquisition</th>
                      <th className="py-2.5 pl-3 pr-5 text-right w-40">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {selectedSnapshot.activePlayers.map((entry) => {
                      const originTeam = TEAM_MAP[entry.player.originTeamId];
                      const isCustomAdded = customPlayerIds.has(entry.player.id);
                      return (
                        <tr
                          key={entry.player.id}
                          className="hover:bg-slate-50/80 transition-colors h-11"
                        >
                          <td className="py-2 pl-5 pr-3 font-mono text-xs text-slate-500 tabular-nums">
                            #{entry.player.jersey}
                          </td>
                          <td className="py-2 px-3 font-medium text-slate-900">
                            {entry.player.name}
                          </td>
                          <td className="py-2 px-3 font-mono text-xs text-slate-600">
                            {entry.player.pos}
                          </td>
                          <td className="py-2 px-3 text-xs">
                            {entry.player.isStarter ? (
                              <span className="font-semibold text-slate-900">
                                Starter
                              </span>
                            ) : (
                              <span className="text-slate-500">Bench</span>
                            )}
                          </td>
                          <td className="py-2 px-3 font-mono text-xs text-slate-500">
                            {originTeam ? originTeam.id : entry.player.originTeamId}
                            {entry.player.entrySeason !== '1991-92' &&
                              ` (${entry.player.entrySeason.slice(0, 4)} Draft)`}
                          </td>
                          <td className="py-2 px-3 text-xs">
                            {entry.status === 'acquired-via-trade' ? (
                              <span className="text-emerald-700 font-medium">
                                Acquired from {entry.acquiredFromTeamId} ·{' '}
                                {entry.acquiredDate}
                              </span>
                            ) : entry.status === 'drafted-later' ? (
                              <span className="text-slate-600">
                                {entry.player.roleNote ??
                                  `Entered ${entry.player.entrySeason}`}
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {entry.player.roleNote ??
                                  '1991–92 Custom Starting Roster'}
                              </span>
                            )}
                          </td>
                          <td className="py-2 pl-3 pr-5 text-right">
                            <div className="inline-flex items-center justify-end gap-3">
                              {isCustomAdded && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onRemoveCustomPlayer(entry.player.id)
                                  }
                                  title="Remove custom player"
                                  aria-label={`Remove ${entry.player.name}`}
                                  className="text-slate-400 hover:text-red-700 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {rosterViewMode === 'live' ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onInitiateTradeForPlayer(
                                        selectedSnapshot.team.id,
                                        entry.player.id
                                      )
                                    }
                                    className="inline-flex items-center gap-1 min-h-11 sm:min-h-8 px-1.5 text-xs font-medium text-red-700 hover:text-red-800 whitespace-nowrap cursor-pointer"
                                  >
                                    <ArrowLeftRight className="w-3 h-3" />
                                    <span>Trade</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onManualRetirePlayer(
                                        entry.player.id,
                                        selectedSnapshot.team.id
                                      )
                                    }
                                    className="inline-flex items-center gap-1 min-h-11 sm:min-h-8 px-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap cursor-pointer"
                                  >
                                    <UserMinus className="w-3 h-3" />
                                    <span>Retire</span>
                                  </button>
                                </>
                              ) : (
                                <span className="text-xs text-slate-400 font-mono">
                                  Locked
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {selectedSnapshot.activePlayers.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 text-center text-sm text-slate-500"
                        >
                          No players active on this expansion roster until their inaugural season or expansion draft.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {rosterViewMode === 'live' &&
                (selectedSnapshot.departedPlayers.length > 0 ||
                  selectedSnapshot.retiredPlayers.length > 0 ||
                  selectedSnapshot.draftPicksAcquired.length > 0) && (
                  <div className="p-5 sm:p-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/40">
                    <div>
                      <h3 className="font-display text-xs font-semibold text-slate-500 tracking-wide mb-2.5">
                        Traded Away From {selectedSnapshot.team.id}
                      </h3>
                      {selectedSnapshot.departedPlayers.length > 0 ? (
                        <ul className="space-y-1.5 text-xs">
                          {selectedSnapshot.departedPlayers.map((dep) => (
                            <li
                              key={`${dep.player.id}-${dep.tradeDate}`}
                              className="flex items-baseline justify-between gap-2 text-slate-600"
                            >
                              <span className="font-medium text-slate-800">
                                {dep.player.name}
                              </span>
                              <span className="font-mono text-slate-500 tabular-nums shrink-0">
                                to {dep.tradedToTeamId} · {dep.tradeDate}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-slate-400">
                          No players traded away.
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xs font-semibold text-slate-500 tracking-wide mb-2.5">
                        Retired From {selectedSnapshot.team.id}
                      </h3>
                      {selectedSnapshot.retiredPlayers.length > 0 ? (
                        <ul className="space-y-2 text-xs">
                          {selectedSnapshot.retiredPlayers.map((ret) => (
                            <li
                              key={`${ret.player.id}-${ret.source}`}
                              className="flex items-center justify-between gap-2 text-slate-600"
                            >
                              <div className="min-w-0">
                                <span className="font-medium text-slate-800">
                                  {ret.player.name}
                                </span>
                                <span className="ml-1.5 font-mono text-[11px] text-slate-500 tabular-nums">
                                  {ret.displayDate} · {ret.source === 'manual' ? 'Manual' : 'Historical'}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRestoreRetiredPlayer(ret)}
                                className="inline-flex items-center gap-1 min-h-9 sm:min-h-7 px-2 rounded border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Restore</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-slate-400">
                          No retired players on this team.
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xs font-semibold text-slate-500 tracking-wide mb-2.5">
                        Draft Picks & Rights Acquired
                      </h3>
                      {selectedSnapshot.draftPicksAcquired.length > 0 ? (
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {selectedSnapshot.draftPicksAcquired.map((pick, idx) => (
                            <li key={idx}>{pick}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-slate-400">
                          No picks acquired via executed trades.
                        </p>
                      )}
                    </div>
                  </div>
                )}
            </div>
          )}
        </>
      )}

      {/* Add Custom Player Modal */}
      {addPlayerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-player-title"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2
                id="add-player-title"
                className="font-display text-base font-bold text-slate-900"
              >
                Add Player to {selectedTeamId}
              </h2>
              <button
                type="button"
                onClick={() => setAddPlayerOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePlayer} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Player Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => {
                    setNewName(e.target.value);
                    setFormError('');
                  }}
                  placeholder="e.g., Anthony Bonner"
                  className="w-full h-10 px-3 rounded-md border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Position
                  </label>
                  <select
                    value={newPos}
                    onChange={(e) => setNewPos(e.target.value as Player['pos'])}
                    className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                  >
                    <option value="PG">PG</option>
                    <option value="SG">SG</option>
                    <option value="SF">SF</option>
                    <option value="PF">PF</option>
                    <option value="C">C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Jersey #
                  </label>
                  <input
                    type="text"
                    value={newJersey}
                    onChange={(e) => setNewJersey(e.target.value)}
                    placeholder="34"
                    className="w-full h-10 px-3 rounded-md border border-slate-200 text-sm text-slate-900 font-mono focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Role / Roster Note (Optional)
                </label>
                <input
                  type="text"
                  value={newRoleNote}
                  onChange={(e) => setNewRoleNote(e.target.value)}
                  placeholder="e.g., Custom 2K27 Bench Wing"
                  className="w-full h-10 px-3 rounded-md border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsStarter}
                  onChange={(e) => setNewIsStarter(e.target.checked)}
                  className="rounded border-slate-300 text-red-700 focus:ring-red-700"
                />
                <span>Include in Starting 5</span>
              </label>

              {formError && (
                <div className="text-xs font-medium text-red-700">{formError}</div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddPlayerOpen(false)}
                  className="px-4 py-2 min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 min-h-9 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-medium cursor-pointer"
                >
                  Add to {selectedTeamId}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
