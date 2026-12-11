import { Search, X } from 'lucide-react';
import { useTeamLook } from '../teamLook';
import { useMemo, useState } from 'react';
import { ERA, HISTORICAL_SIGNINGS, TEAM_MAP } from '../data/era';
import { areSigningsReady } from '../data/eras';
import { usePrefs } from '../i18n/PreferencesContext';
import { LeagueLedgerState, TradeDecisionStatus, TradeSignificance } from '../types/nba';
import { computePlayerLocations, resolvePlayer } from '../utils/rosterEngine';
import { SeasonInPreparation } from './SeasonInPreparation';
import { SigningCard } from './SigningCard';

interface SigningQueueViewProps {
  state: LeagueLedgerState;
  selectedTeamFilter: string;
  onClearTeamFilter: () => void;
  onSetSigningDecision: (signingId: string, status: TradeDecisionStatus) => void;
  onSignElsewhere: (playerId: string, teamId: string, basedOnSigningId: string) => void;
}

export function SigningQueueView({
  state,
  selectedTeamFilter,
  onClearTeamFilter,
  onSetSigningDecision,
  onSignElsewhere,
}: SigningQueueViewProps) {
  const { fullName } = useTeamLook();
  const { t } = usePrefs();
  const [searchQuery, setSearchQuery] = useState('');
  const [scope, setScope] = useState<'season' | 'all'>('season');
  const [statusFilter, setStatusFilter] = useState<'all' | TradeDecisionStatus>('all');
  const [tierFilter, setTierFilter] = useState<'all' | TradeSignificance>('all');

  const locations = useMemo(() => computePlayerLocations(state), [state]);
  const seasonReady = areSigningsReady(ERA, state.activeSeason);
  const eraHasSignings = HISTORICAL_SIGNINGS.length > 0;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HISTORICAL_SIGNINGS.filter((sg) => {
      if (scope === 'season' && sg.season !== state.activeSeason) return false;
      if (
        selectedTeamFilter !== 'ALL' &&
        sg.toTeamId !== selectedTeamFilter &&
        sg.fromTeamId !== selectedTeamFilter
      )
        return false;
      const st: TradeDecisionStatus = state.signingDecisions?.[sg.id] ?? 'pending';
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (tierFilter !== 'all' && sg.significance !== tierFilter) return false;
      if (q) {
        const player = resolvePlayer(sg.playerId, state.customPlayers);
        const teams = [sg.toTeamId, sg.fromTeamId ?? ''].flatMap((id) => {
          const tm = TEAM_MAP[id];
          return tm ? [id, tm.city, tm.name] : [id];
        });
        const hay = [player?.name ?? sg.playerId, sg.summary, ...teams].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, scope, state, selectedTeamFilter, statusFilter, tierFilter]);

  const showPreparation = !eraHasSignings || (scope === 'season' && !seasonReady);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
            {t('Free-Agent Signings')}
            {selectedTeamFilter !== 'ALL' && TEAM_MAP[selectedTeamFilter] && (
              <span className="text-slate-500 font-semibold">
                {' '}· {fullName(selectedTeamFilter)}
              </span>
            )}
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl line-clamp-2 sm:line-clamp-none">
            {t('Real-life players who changed teams without a trade: free agency, waiver pickups and comebacks. Mark them signed to move them in your live rosters, or sign anyone yourself from the free-agent pool in League Rosters.')}
          </p>
        </div>
        {selectedTeamFilter !== 'ALL' && (
          <button
            type="button"
            onClick={onClearTeamFilter}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 sm:min-h-9 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer self-start"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t('Clear Team ({team})', { team: selectedTeamFilter })}</span>
          </button>
        )}
      </div>

      {eraHasSignings && (
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 sm:gap-3">
          <div className="relative flex-1 xl:max-w-md xl:min-w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search player or team...')}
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
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-md w-full sm:w-auto">
              {(['season', 'all'] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setScope(sc)}
                  className={`flex-1 sm:flex-initial px-3 py-1.5 min-h-10 sm:min-h-8 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer text-center ${
                    scope === sc ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sc === 'season' ? t('This Season') : t('All {range}', { range: ERA.range })}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-md w-full sm:w-auto">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: 'Pending' },
                  { id: 'executed', label: 'Signed' },
                  { id: 'skipped', label: 'Skipped' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`flex-1 sm:flex-initial px-2.5 py-1.5 min-h-10 sm:min-h-8 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer text-center ${
                    statusFilter === item.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(item.label)}
                </button>
              ))}
            </div>
            <select
              aria-label={t('Filter by trade significance')}
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value as 'all' | TradeSignificance)}
              className="h-10 sm:h-10 sm:h-9 w-full sm:w-auto px-3 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-slate-400"
            >
              <option value="all">{t('All Tiers')}</option>
              <option value="Blockbuster">{t('Blockbuster Only')}</option>
              <option value="Major">{t('Major Signings')}</option>
              <option value="Notable">{t('Notable Signings')}</option>
            </select>
          </div>
        </div>
      )}

      {showPreparation ? (
        <SeasonInPreparation
          season={state.activeSeason}
          message={t('Free-agent signings for the {era} are being added in phases. Meanwhile you can release and sign players yourself from League Rosters.', {
            era: t(ERA.name),
          })}
        />
      ) : (
        <>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            {filtered.length === 1 ? t('Showing 1 signing') : t('Showing {n} signings', { n: filtered.length })}
          </div>
          {filtered.length > 0 ? (
            <div className="space-y-4">
              {filtered.map((sg) => (
                <SigningCard
                  key={sg.id}
                  signing={sg}
                  status={state.signingDecisions?.[sg.id] ?? 'pending'}
                  state={state}
                  liveTeamId={locations[sg.playerId]}
                  customPlayers={state.customPlayers}
                  onSetDecision={onSetSigningDecision}
                  onSignElsewhere={onSignElsewhere}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <h3 className="font-display text-base font-semibold text-slate-900">{t('No matching signings')}</h3>
              <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
                {t('Try clearing your search query or resetting the status filter.')}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
