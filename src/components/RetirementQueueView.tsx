import { Search, X } from 'lucide-react';
import { useTeamLook } from '../teamLook';
import { useMemo, useState } from 'react';
import { isSeasonReady } from '../data/eras';
import { ERA, HISTORICAL_RETIREMENTS } from '../data/era';
import { TEAM_MAP } from '../data/era';
import {
  LeagueLedgerState,
  RetirementTier,
  TradeDecisionStatus,
} from '../types/nba';
import { computeLeagueRosters, resolvePlayer } from '../utils/rosterEngine';
import { RetirementCard } from './RetirementCard';
import { usePrefs } from '../i18n/PreferencesContext';
import { SeasonInPreparation } from './SeasonInPreparation';

interface RetirementQueueViewProps {
  state: LeagueLedgerState;
  selectedTeamFilter: string;
  onClearTeamFilter: () => void;
  onSetRetirementDecision: (retirementId: string, status: TradeDecisionStatus) => void;
}

export function RetirementQueueView({
  state,
  selectedTeamFilter,
  onClearTeamFilter,
  onSetRetirementDecision,
}: RetirementQueueViewProps) {
  const { fullName } = useTeamLook();
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = usePrefs();
  const [scope, setScope] = useState<'season' | 'all'>('season');
  const [statusFilter, setStatusFilter] = useState<'all' | TradeDecisionStatus>('all');
  const [tierFilter, setTierFilter] = useState<'all' | RetirementTier>('all');

  const playerLiveTeamMap = useMemo(() => {
    const snapshots = computeLeagueRosters(state, 'live');
    const map: Record<string, string> = {};
    for (const [teamId, snap] of Object.entries(snapshots)) {
      for (const entry of snap.activePlayers) {
        map[entry.player.id] = teamId;
      }
    }
    return map;
  }, [state]);

  const filteredRetirements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return HISTORICAL_RETIREMENTS.filter((ret) => {
      if (scope === 'season' && ret.season !== state.activeSeason) {
        return false;
      }

      const liveTeamId = playerLiveTeamMap[ret.playerId];
      if (
        selectedTeamFilter !== 'ALL' &&
        ret.teamId !== selectedTeamFilter &&
        liveTeamId !== selectedTeamFilter
      ) {
        return false;
      }

      const retStatus: TradeDecisionStatus =
        state.retirementDecisions?.[ret.id] ?? 'pending';
      if (statusFilter !== 'all' && retStatus !== statusFilter) {
        return false;
      }

      if (tierFilter !== 'all' && ret.tier !== tierFilter) {
        return false;
      }

      if (q) {
        const player = resolvePlayer(ret.playerId, state.customPlayers);
        const histTeam = TEAM_MAP[ret.teamId];
        const liveTeam = liveTeamId ? TEAM_MAP[liveTeamId] : undefined;

        const matchesPlayer =
          player?.name.toLowerCase().includes(q) ||
          ret.playerId.toLowerCase().includes(q);
        const matchesSummary = ret.summary.toLowerCase().includes(q);
        const matchesTeam =
          ret.teamId.toLowerCase().includes(q) ||
          histTeam?.city.toLowerCase().includes(q) ||
          histTeam?.name.toLowerCase().includes(q) ||
          liveTeamId?.toLowerCase().includes(q) ||
          liveTeam?.city.toLowerCase().includes(q) ||
          liveTeam?.name.toLowerCase().includes(q);

        if (!matchesPlayer && !matchesSummary && !matchesTeam) {
          return false;
        }
      }

      return true;
    });
  }, [
    searchQuery,
    scope,
    state.activeSeason,
    state.retirementDecisions,
    state.customPlayers,
    selectedTeamFilter,
    statusFilter,
    tierFilter,
    playerLiveTeamMap,
  ]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
            {t('Historical Retirement Queue')}
            {selectedTeamFilter !== 'ALL' && TEAM_MAP[selectedTeamFilter] && (
              <span className="text-slate-500 font-semibold">
                {' '}· {fullName(selectedTeamFilter)}
              </span>
            )}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl line-clamp-3 sm:line-clamp-none">
            {scope === 'season'
              ? t('Real-life NBA retirements for this season. Mark players retired to match history or skip to keep them active in an alternate timeline. You can also retire any player manually from League Rosters.')
              : t('Every notable real-life NBA retirement from {start} through {end}, kept synchronized with your live rosters without modifying your {start} starting baseline.', { start: ERA.startLabel, end: ERA.endLabel })}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectedTeamFilter !== 'ALL' && (
            <button
              type="button"
              onClick={onClearTeamFilter}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('Clear Team ({team})', { team: selectedTeamFilter })}</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 sm:gap-3">
        <div className="relative flex-1 xl:max-w-md xl:min-w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('Search player, team, or retirement note...')}
            className="w-full h-10 pl-9 pr-8 rounded-md border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t('Clear search')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Scope Switch */}
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-md w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setScope('season')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 min-h-10 sm:min-h-8 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer text-center ${
                scope === 'season'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('This Season')}
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`flex-1 sm:flex-initial px-3 py-1.5 min-h-10 sm:min-h-8 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer text-center ${
                scope === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('All {range}', { range: ERA.range })}
            </button>
          </div>

          {/* Status Filter */}
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-md w-full sm:w-auto">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'pending', label: 'Pending' },
                { id: 'executed', label: 'Retired' },
                { id: 'skipped', label: 'Skipped' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`flex-1 sm:flex-initial px-2.5 py-1.5 min-h-10 sm:min-h-8 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer text-center ${
                  statusFilter === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(item.label)}
              </button>
            ))}
          </div>

          {/* Tier Filter */}
          <select
            aria-label={t('Filter by player tier')}
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value as 'all' | RetirementTier)}
            className="h-10 sm:h-10 sm:h-9 w-full sm:w-auto px-3 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-slate-400"
          >
            <option value="all">{t('All Tiers')}</option>
            <option value="Legend">{t('Legends Only')}</option>
            <option value="All-Star">{t('All-Stars')}</option>
            <option value="Veteran">{t('Notable Veterans')}</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className={`flex items-center justify-between text-xs text-slate-500 ${scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? 'hidden' : ''}`}>
        <span className="font-mono tabular-nums">
          {filteredRetirements.length === 1
            ? t('Showing 1 retirement')
            : t('Showing {n} retirements', { n: filteredRetirements.length })}
        </span>
      </div>

      {scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? (
        <SeasonInPreparation season={state.activeSeason} />
      ) : null}
      {/* Retirement Cards List */}
      {scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? null : filteredRetirements.length > 0 ? (
        <div className="space-y-4">
          {filteredRetirements.map((ret) => (
            <RetirementCard
              key={ret.id}
              retirement={ret}
              status={state.retirementDecisions?.[ret.id] ?? 'pending'}
              liveTeamId={playerLiveTeamMap[ret.playerId]}
              customPlayers={state.customPlayers}
              onSetDecision={onSetRetirementDecision}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {t('No matching historical retirements')}
          </h3>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            {scope === 'season'
              ? t('No notable historical retirements match your current filters in this season. Switch to All {range} to browse every era retirement.', { range: ERA.range })
              : t('Try clearing your search query or resetting the status filter.')}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
                setTierFilter('all');
                setScope('all');
                onClearTeamFilter();
              }}
              className="px-4 py-2 min-h-11 sm:min-h-10 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              {t('Show All {range} Retirements', { range: ERA.range })}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
