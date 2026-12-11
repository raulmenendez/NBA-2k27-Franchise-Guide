import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HISTORICAL_RETIREMENTS } from '../data/historicalRetirements';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { SEASONS } from '../data/teams1992';
import { usePrefs } from '../i18n/PreferencesContext';
import { LeagueLedgerState, SeasonId } from '../types/nba';

interface SeasonSwitcherProps {
  state: LeagueLedgerState;
  onSelectSeason: (season: SeasonId) => void;
}

/**
 * Season "cover": always-visible season context with previous/next stepping
 * and progress for the active season. Compact on phones, roomier on desktop.
 */
export function SeasonSwitcher({ state, onSelectSeason }: SeasonSwitcherProps) {
  const { t, seasonLabel, seasonShort } = usePrefs();
  const idx = SEASONS.findIndex((s) => s.id === state.activeSeason);
  const prev = idx > 0 ? SEASONS[idx - 1] : null;
  const next = idx < SEASONS.length - 1 ? SEASONS[idx + 1] : null;

  const trades = HISTORICAL_TRADES.filter((tr) => tr.season === state.activeSeason);
  const tradesDecided = trades.filter((tr) => state.decisions[tr.id]).length;
  const rets = HISTORICAL_RETIREMENTS.filter((r) => r.season === state.activeSeason);
  const retsDecided = rets.filter((r) => state.retirementDecisions?.[r.id]).length;
  const total = trades.length + rets.length;
  const done = tradesDecided + retsDecided;
  const pct = total === 0 ? 100 : Math.round((done / total) * 100);

  const big = seasonShort(state.activeSeason);

  const arrowClass =
    'inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0';

  return (
    <section
      aria-label={t('Simulation Season')}
      className="relative overflow-hidden rounded-xl bg-brand-navy text-brand-cream dark:bg-brand-navy-deep dark:ring-1 dark:ring-white/10 mb-5 sm:mb-6"
    >
      {/* Retro stripes accent */}
      <div className="absolute right-0 top-0 bottom-0 w-2 sm:w-3 retro-stripes" aria-hidden="true" />

      <div className="flex items-center gap-2 sm:gap-4 px-2 sm:px-4 py-3 sm:py-4 pr-4 sm:pr-7">
        <button
          type="button"
          className={arrowClass}
          disabled={!prev}
          onClick={() => prev && onSelectSeason(prev.id)}
          aria-label={prev ? t('Previous season: {s}', { s: seasonLabel(prev.id) }) : t('Previous season')}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
            {t('Season {n} of {total}', { n: idx + 1, total: SEASONS.length })}
          </div>
          <div className="font-condensed font-extrabold leading-none text-3xl sm:text-5xl tracking-tight mt-0.5">
            {big}
          </div>
          <div className="text-xs sm:text-sm text-brand-cream/70 mt-1 truncate">
            {seasonLabel(state.activeSeason)}
          </div>
        </div>

        <div className="hidden sm:block w-48 shrink-0">
          <div className="flex justify-between text-xs text-brand-cream/70 mb-1.5">
            <span>{t('Season progress')}</span>
            <span className="font-mono tabular-nums text-brand-cream">{pct}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 font-mono text-[11px] tabular-nums text-brand-cream/70">
            {t('{a}/{b} trades', { a: tradesDecided, b: trades.length })} ·{' '}
            {t('{a}/{b} retirements', { a: retsDecided, b: rets.length })}
          </div>
        </div>

        <button
          type="button"
          className={arrowClass}
          disabled={!next}
          onClick={() => next && onSelectSeason(next.id)}
          aria-label={next ? t('Next season: {s}', { s: seasonLabel(next.id) }) : t('Next season')}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Phone progress strip */}
      <div className="sm:hidden px-4 pb-3 pr-6">
        <div className="flex justify-between font-mono text-[11px] tabular-nums text-brand-cream/70 mb-1">
          <span>
            {t('{a}/{b} trades', { a: tradesDecided, b: trades.length })} ·{' '}
            {t('{a}/{b} retirements', { a: retsDecided, b: rets.length })}
          </span>
          <span className="text-brand-cream">{pct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </section>
  );
}
