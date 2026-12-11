import { Search, X } from 'lucide-react';
import { useTeamLook } from '../teamLook';
import { useMemo, useState } from 'react';
import { isSeasonReady } from '../data/eras';
import { ERA, HISTORICAL_TRADES } from '../data/era';
import { PLAYER_MAP } from '../data/era';
import { TEAM_MAP } from '../data/era';
import {
  HistoricalTrade,
  LeagueLedgerState,
  TradeDecisionStatus,
  TradeSignificance,
} from '../types/nba';
import { usePrefs } from '../i18n/PreferencesContext';
import { SeasonInPreparation } from './SeasonInPreparation';
import { TradeCard } from './TradeCard';

interface TradeQueueViewProps {
  state: LeagueLedgerState;
  selectedTeamFilter: string;
  onClearTeamFilter: () => void;
  onSetDecision: (tradeId: string, status: TradeDecisionStatus) => void;
  onCustomizeTrade: (trade: HistoricalTrade) => void;
}

export function TradeQueueView({
  state,
  selectedTeamFilter,
  onClearTeamFilter,
  onSetDecision,
  onCustomizeTrade,
}: TradeQueueViewProps) {
  const { fullName } = useTeamLook();
  const { t, eraNote, tradeTitle } = usePrefs();
  const [searchQuery, setSearchQuery] = useState('');
  const [scope, setScope] = useState<'season' | 'all'>('season');
  const [statusFilter, setStatusFilter] = useState<'all' | TradeDecisionStatus>('all');
  const [tierFilter, setTierFilter] = useState<'all' | TradeSignificance>('all');

  const filteredTrades = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return HISTORICAL_TRADES.filter((trade) => {
      if (scope === 'season' && trade.season !== state.activeSeason) {
        return false;
      }

      if (
        selectedTeamFilter !== 'ALL' &&
        !trade.teamsInvolved.includes(selectedTeamFilter)
      ) {
        return false;
      }

      const tradeStatus: TradeDecisionStatus = state.decisions[trade.id] ?? 'pending';
      if (statusFilter !== 'all' && tradeStatus !== statusFilter) {
        return false;
      }

      if (tierFilter !== 'all' && trade.significance !== tierFilter) {
        return false;
      }

      if (q) {
        const matchesTitle =
          trade.title.toLowerCase().includes(q) ||
          tradeTitle(trade.title).toLowerCase().includes(q);
        const matchesImpact = trade.historicalImpact.toLowerCase().includes(q);
        const matchesTeam = trade.teamsInvolved.some((tid) => {
          const team = TEAM_MAP[tid];
          return (
            tid.toLowerCase().includes(q) ||
            team?.city.toLowerCase().includes(q) ||
            team?.name.toLowerCase().includes(q)
          );
        });
        const matchesPlayer = trade.legs.some((leg) =>
          leg.playersIn.some((pid) => {
            const p = PLAYER_MAP[pid];
            return p ? p.name.toLowerCase().includes(q) : pid.toLowerCase().includes(q);
          })
        );
        if (!matchesTitle && !matchesImpact && !matchesTeam && !matchesPlayer) {
          return false;
        }
      }

      return true;
    });
  }, [
    searchQuery,
    scope,
    state.activeSeason,
    state.decisions,
    selectedTeamFilter,
    statusFilter,
    tierFilter,
    tradeTitle,
  ]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
            {t('Historical Trade Queue')}
            {selectedTeamFilter !== 'ALL' && TEAM_MAP[selectedTeamFilter] && (
              <span className="text-slate-500 font-semibold">
                {' '}· {fullName(selectedTeamFilter)}
              </span>
            )}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl line-clamp-3 sm:line-clamp-none">
            {scope === 'season'
              ? eraNote(state.activeSeason)
              : t('Review and manually decide every significant NBA trade from {start} through {end} while preserving your 2K27 starting rosters.', { start: ERA.startLabel, end: ERA.endLabel })}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectedTeamFilter !== 'ALL' && (
            <button
              type="button"
              onClick={onClearTeamFilter}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('Clear Team ({team})', { team: selectedTeamFilter })}</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 sm:gap-3">
        {/* Search Input */}
        <div className="relative flex-1 xl:max-w-md xl:min-w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('Search player, team, or trade...')}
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

        {/* Segmented Filter Controls */}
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
                { id: 'executed', label: 'Executed' },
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
            aria-label={t('Filter by trade significance')}
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value as 'all' | TradeSignificance)}
            className="h-10 sm:h-9 w-full sm:w-auto px-3 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-slate-400"
          >
            <option value="all">{t('All Tiers')}</option>
            <option value="Blockbuster">{t('Blockbuster Only')}</option>
            <option value="Major">{t('Major Trades')}</option>
            <option value="Notable">{t('Notable Trades')}</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className={`flex items-center justify-between text-xs text-slate-500 ${scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? 'hidden' : ''}`}>
        <span className="font-mono tabular-nums">
          {filteredTrades.length === 1
            ? t('Showing 1 trade')
            : t('Showing {n} trades', { n: filteredTrades.length })}
        </span>
      </div>

      {scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? (
        <SeasonInPreparation season={state.activeSeason} />
      ) : null}
      {/* Trade Cards List */}
      {scope === 'season' && !isSeasonReady(ERA, state.activeSeason) ? null : filteredTrades.length > 0 ? (
        <div className="space-y-4">
          {filteredTrades.map((trade) => (
            <TradeCard
              key={trade.id}
              trade={trade}
              status={state.decisions[trade.id] ?? 'pending'}
              onSetDecision={onSetDecision}
              onCustomizeTrade={onCustomizeTrade}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {t('No matching historical trades')}
          </h3>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            {t('Try clearing your search query, switching to All {range} seasons, or resetting the status filter.', { range: ERA.range })}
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
              className="px-4 py-2 min-h-10 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              {t('Show All {range} Trades', { range: ERA.range })}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
