import { ClipboardList, Compass, Download, RotateCcw, Upload } from 'lucide-react';
import { useTeamLook } from '../teamLook';
import { ChangeEvent, useRef } from 'react';
import { ERA, HISTORICAL_RETIREMENTS, HISTORICAL_SIGNINGS } from '../data/era';
import { HISTORICAL_TRADES } from '../data/era';
import { SEASONS, TEAMS } from '../data/era';
import { LeagueLedgerState, SeasonId } from '../types/nba';
import { usePrefs } from '../i18n/PreferencesContext';
import { isTeamActiveInSeason } from '../utils/rosterEngine';
import { PWAInstallButton } from './PWAInstallButton';
import { LanguageToggle, TextSizeToggle, ThemeToggle } from './TopBar';

interface SidebarProps {
  state: LeagueLedgerState;
  onSelectSeason: (season: SeasonId) => void;
  selectedTeamFilter: string;
  onSelectTeamFilter: (teamId: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetLedger: () => void;
  onOpenEraSetup: () => void;
  onOpenLog: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  state,
  onSelectSeason,
  selectedTeamFilter,
  onSelectTeamFilter,
  onExportJson,
  onImportJson,
  onResetLedger,
  onOpenEraSetup,
  onOpenLog,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const { fullName } = useTeamLook();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t, seasonShort } = usePrefs();

  const executedCount = HISTORICAL_TRADES.filter(
    (t) => state.decisions[t.id] === 'executed'
  ).length;
  const skippedCount = HISTORICAL_TRADES.filter(
    (t) => state.decisions[t.id] === 'skipped'
  ).length;
  const pendingCount = HISTORICAL_TRADES.length - executedCount - skippedCount;
  const retiredHistoricalCount = HISTORICAL_RETIREMENTS.filter(
    (r) => state.retirementDecisions?.[r.id] === 'executed'
  ).length;
  const manualRetiredCount = Object.keys(state.manualRetirements ?? {}).length;

  const activeTeams = TEAMS.filter((t) =>
    isTeamActiveInSeason(t.id, state.activeSeason)
  ).sort((a, b) => a.city.localeCompare(b.city));

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
      e.target.value = '';
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-[264px] shrink-0">
      {/* Season Progression */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="sidebar-season-select"
            className="font-display text-xs font-semibold text-slate-500 tracking-wide"
          >
            {t('Simulation Season')}
          </label>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {ERA.range}
          </span>
        </div>

        <select
          id="sidebar-season-select"
          value={state.activeSeason}
          onChange={(e) => {
            onSelectSeason(e.target.value as SeasonId);
            onCloseMobile();
          }}
          className="w-full h-11 sm:h-10 px-3 rounded-md border border-slate-200 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-400 cursor-pointer"
        >
          {SEASONS.map((season) => {
            const seasonTrades = HISTORICAL_TRADES.filter((t) => t.season === season.id);
            const seasonExecuted = seasonTrades.filter(
              (t) => state.decisions[t.id] === 'executed'
            ).length;
            return (
              <option key={season.id} value={season.id}>
                {seasonShort(season.id)} · {seasonExecuted}/{seasonTrades.length} {t('trades')}
              </option>
            );
          })}
        </select>

        {(() => {
          const activeTrades = HISTORICAL_TRADES.filter(
            (t) => t.season === state.activeSeason
          );
          const activeTradesExec = activeTrades.filter(
            (t) => state.decisions[t.id] === 'executed'
          ).length;
          const activeRetirements = HISTORICAL_RETIREMENTS.filter(
            (r) => r.season === state.activeSeason
          );
          const activeRetirementsExec = activeRetirements.filter(
            (r) => state.retirementDecisions?.[r.id] === 'executed'
          ).length;

          return (
            <div className="mt-2 font-mono text-[11px] text-slate-500 tabular-nums">
              {t('{a}/{b} trades executed', { a: activeTradesExec, b: activeTrades.length })}
              {' · '}
              {activeRetirements.length > 0
                ? t('{a}/{b} retired', { a: activeRetirementsExec, b: activeRetirements.length })
                : t('0 retirements')}
            </div>
          );
        })()}
      </div>

      {/* Decision Summary */}
      <div className="p-5 border-b border-slate-200">
        <h2 className="font-display text-xs font-semibold text-slate-500 tracking-wide">
          {t('Whole league decisions')}
        </h2>
        <p className="text-[11px] text-slate-400 mb-3">{t('All seasons {range}', { range: ERA.range })}</p>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <div className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
              {executedCount}
            </div>
            <div className="text-xs text-slate-500">{t('Executed')}</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-amber-700 tabular-nums">
              {pendingCount}
            </div>
            <div className="text-xs text-slate-500">{t('Pending')}</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-slate-600 tabular-nums">
              {skippedCount}
            </div>
            <div className="text-xs text-slate-500">{t('Skipped')}</div>
          </div>
        </div>
        {state.customTrades.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">{t('Custom manual trades')}</span>
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {state.customTrades.length}
            </span>
          </div>
        )}
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">{t('Historical retirements')}</span>
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {retiredHistoricalCount}/{HISTORICAL_RETIREMENTS.length}
            </span>
          </div>
          {HISTORICAL_SIGNINGS.length > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t('Historical signings')}</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {HISTORICAL_SIGNINGS.filter((sg) => state.signingDecisions?.[sg.id] === 'executed').length}/{HISTORICAL_SIGNINGS.length}
              </span>
            </div>
          )}
          {manualRetiredCount > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t('Manual retirements')}</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {manualRetiredCount}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Team Focus */}
      <div className="p-5 border-b border-slate-200">
        <label
          htmlFor="sidebar-team-filter"
          className="block font-display text-xs font-semibold text-slate-500 tracking-wide mb-2"
        >
          {t('Filter Franchise')}
        </label>
        <select
          id="sidebar-team-filter"
          value={selectedTeamFilter}
          onChange={(e) => onSelectTeamFilter(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
        >
          <option value="ALL">{t('All Franchises ({n})', { n: activeTeams.length })}</option>
          {activeTeams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.id} — {fullName(team.id)}
            </option>
          ))}
        </select>
      </div>

      {/* Save Backup, Install & Baseline Reset */}
      <div className="p-5 mt-auto space-y-2">
        <div className="lg:hidden grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenLog}
            className="inline-flex items-center justify-center gap-2 h-11 px-3 rounded-md bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" />
            <span>{t('Log')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenEraSetup}
            className="inline-flex items-center justify-center gap-2 h-11 px-3 rounded-md bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>{t('Era Setup')}</span>
          </button>
        </div>
        <div className="sm:hidden flex items-center justify-between gap-2 pb-3 mb-1 border-b border-slate-100">
          <LanguageToggle tone="light" />
          <TextSizeToggle tone="light" />
          <ThemeToggle tone="light" />
        </div>
        <div className="text-xs text-slate-500 mb-2">
          {t('2K27 {start} Base Rosters stay locked. Auto-saved offline.', { start: ERA.startLabel })}
        </div>
        <PWAInstallButton variant="full" />
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('Export')}</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t('Import')}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        <button
          type="button"
          onClick={onResetLedger}
          className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-red-50 hover:border-red-200 hover:text-red-700 text-xs font-medium text-slate-600 transition-colors whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t('Reset to 2K27 Start')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full overflow-y-auto">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
