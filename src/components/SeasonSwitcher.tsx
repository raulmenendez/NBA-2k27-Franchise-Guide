import { Check, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ERA, HISTORICAL_RETIREMENTS, HISTORICAL_SIGNINGS, HISTORICAL_TRADES, SEASONS } from '../data/era';
import { ERA_DATASETS, ERA_ORDER, isSeasonReady } from '../data/eras';
import { useEraSwitch } from '../eraContext';
import { usePrefs } from '../i18n/PreferencesContext';
import { LeagueLedgerState, SeasonId } from '../types/nba';

interface SeasonSwitcherProps {
  state: LeagueLedgerState;
  onSelectSeason: (season: SeasonId) => void;
}

function seasonProgress(state: LeagueLedgerState, season: SeasonId) {
  const trades = HISTORICAL_TRADES.filter((tr) => tr.season === season);
  const rets = HISTORICAL_RETIREMENTS.filter((r) => r.season === season);
  const signings = HISTORICAL_SIGNINGS.filter((sg) => sg.season === season);
  const tradesDecided = trades.filter((tr) => state.decisions[tr.id]).length;
  const retsDecided = rets.filter((r) => state.retirementDecisions?.[r.id]).length;
  const signingsDecided = signings.filter((sg) => state.signingDecisions?.[sg.id]).length;
  const total = trades.length + rets.length + signings.length;
  const done = tradesDecided + retsDecided + signingsDecided;
  return { trades, rets, signings, tradesDecided, retsDecided, signingsDecided, total, done, pct: total === 0 ? 0 : Math.round((done / total) * 100) };
}

/**
 * Era selector + season "cover" + season navigator for the selected era.
 * Visible on every tab so the simulation context is never hidden.
 */
export function SeasonSwitcher({ state, onSelectSeason }: SeasonSwitcherProps) {
  const { t, seasonLabel, seasonShort } = usePrefs();
  const { eraId, switchEra } = useEraSwitch();
  const chipRowRef = useRef<HTMLDivElement>(null);

  const idx = SEASONS.findIndex((s) => s.id === state.activeSeason);
  const prev = idx > 0 ? SEASONS[idx - 1] : null;
  const next = idx < SEASONS.length - 1 ? SEASONS[idx + 1] : null;
  const ready = isSeasonReady(ERA, state.activeSeason);
  const p = seasonProgress(state, state.activeSeason);

  // Keep the active season chip in view on phones.
  useEffect(() => {
    const el = chipRowRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [state.activeSeason]);

  const arrowClass =
    'inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-cream/10 hover:bg-brand-cream/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0';

  return (
    <div className="mb-4 sm:mb-6 space-y-2 sm:space-y-2.5">
      {/* Era selector */}
      <div
        role="tablist"
        aria-label={t('Era')}
        className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-brand-cream/5"
      >
        {ERA_ORDER.map((id) => {
          const meta = ERA_DATASETS[id].meta;
          const active = id === eraId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => !active && switchEra(id)}
              className={`flex-1 min-h-11 px-3 py-1 sm:py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-brand-navy text-brand-cream shadow-sm dark:bg-brand-orange dark:text-brand-navy'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60 dark:hover:bg-brand-cream/5'
              }`}
            >
              <span className="block font-condensed text-sm sm:text-lg font-bold leading-tight">
                {t(meta.name)}
              </span>
              <span
                className={`block font-mono text-[11px] tabular-nums ${
                  active ? 'opacity-80' : 'text-slate-500'
                }`}
              >
                {meta.range}
                {meta.readySeasons !== 'all' && (
                  <span className="ml-1.5 font-sans">· {t('In progress')}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Season cover */}
      <section
        aria-label={t('Simulation Season')}
        className="relative overflow-hidden rounded-xl bg-brand-navy text-brand-cream dark:bg-[#1b2d4d] dark:ring-1 dark:ring-brand-cream/10"
      >
        <div className="absolute right-0 top-0 bottom-0 w-2 sm:w-3 retro-stripes" aria-hidden="true" />

        <div className="flex items-center gap-2 sm:gap-4 px-2 sm:px-4 pt-2 sm:pt-4 pb-1.5 sm:pb-2 pr-4 sm:pr-7">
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
              <span className="hidden sm:inline">{t(ERA.name)} · </span>
              {t('Season {n} of {total}', { n: idx + 1, total: SEASONS.length })}
            </div>
            <div className="font-condensed font-extrabold leading-none text-[28px] sm:text-5xl tracking-tight mt-0.5">
              {seasonShort(state.activeSeason)}
            </div>
            <div className="hidden sm:block text-sm text-brand-cream/70 mt-1 truncate">{seasonLabel(state.activeSeason)}</div>
          </div>

          <div className="hidden sm:block w-48 shrink-0">
            {ready ? (
              <>
                <div className="flex justify-between text-xs text-brand-cream/70 mb-1.5">
                  <span>{t('Season progress')}</span>
                  <span className="font-mono tabular-nums text-brand-cream">{p.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-brand-cream/15 overflow-hidden">
                  <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${p.pct}%` }} />
                </div>
                <div className="mt-2 font-mono text-[11px] tabular-nums text-brand-cream/70">
                  {t('{a}/{b} trades', { a: p.tradesDecided, b: p.trades.length })} ·{' '}
                  {p.signings.length > 0 && <>{t('{a}/{b} signings', { a: p.signingsDecided, b: p.signings.length })} · </>}
                  {t('{a}/{b} retirements', { a: p.retsDecided, b: p.rets.length })}
                </div>
              </>
            ) : (
              <div className="inline-flex items-center gap-1.5 text-xs text-brand-cream/80">
                <Clock className="w-3.5 h-3.5" />
                {t('Season data in preparation')}
              </div>
            )}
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
        <div className="sm:hidden px-4 pb-2 pr-6">
          {ready ? (
            <>
              <div className="flex justify-between font-mono text-[11px] tabular-nums text-brand-cream/70 mb-1">
                <span>{t('{a}/{b} decisions this season', { a: p.done, b: p.total })}</span>
                <span className="text-brand-cream">{p.pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-brand-cream/15 overflow-hidden">
                <div className="h-full rounded-full bg-brand-orange transition-all" style={{ width: `${p.pct}%` }} />
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-brand-cream/80">
              <Clock className="w-3.5 h-3.5" />
              {t('Season data in preparation')}
            </div>
          )}
        </div>

        {/* Season navigator for the selected era */}
        <nav
          aria-label={t('Seasons in this era')}
          ref={chipRowRef}
          className="scroll-row flex gap-1.5 overflow-x-auto px-3 sm:px-4 pb-2.5 sm:pb-3 pt-1 pr-5 sm:pr-7"
        >
          {SEASONS.map((s) => {
            const active = s.id === state.activeSeason;
            const sReady = isSeasonReady(ERA, s.id);
            const sp = seasonProgress(state, s.id);
            const complete = sReady && sp.total > 0 && sp.done === sp.total;
            return (
              <button
                key={s.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                title={sReady ? seasonLabel(s.id) : `${seasonLabel(s.id)} · ${t('Season data in preparation')}`}
                onClick={() => onSelectSeason(s.id)}
                className={`relative shrink-0 inline-flex items-center gap-1 h-9 px-2.5 rounded-md font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-cream text-brand-navy font-semibold'
                    : sReady
                      ? 'bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20'
                      : 'bg-brand-cream/5 text-brand-cream/50 hover:bg-brand-cream/10'
                }`}
              >
                {complete && <Check className="w-3 h-3 text-emerald-300 shrink-0" strokeWidth={3} />}
                {!sReady && <Clock className="w-3 h-3 shrink-0" />}
                <span>{seasonShort(s.id)}</span>
                {sReady && !complete && sp.done > 0 && (
                  <span
                    className={`absolute left-1.5 right-1.5 bottom-1 h-0.5 rounded-full ${active ? 'bg-brand-navy/20' : 'bg-brand-cream/15'}`}
                    aria-hidden="true"
                  >
                    <span className="block h-full rounded-full bg-brand-orange" style={{ width: `${sp.pct}%` }} />
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </section>
    </div>
  );
}
