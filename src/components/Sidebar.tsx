import { Download, RotateCcw, Upload } from 'lucide-react';
import { ChangeEvent, useRef } from 'react';
import { HISTORICAL_TRADES } from '../data/historicalTrades';
import { SEASONS, TEAMS_1992 } from '../data/teams1992';
import { LeagueLedgerState, SeasonId } from '../types/nba';
import { isTeamActiveInSeason } from '../utils/rosterEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface SidebarProps {
  state: LeagueLedgerState;
  onSelectSeason: (season: SeasonId) => void;
  selectedTeamFilter: string;
  onSelectTeamFilter: (teamId: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetLedger: () => void;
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
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const executedCount = HISTORICAL_TRADES.filter(
    (t) => state.decisions[t.id] === 'executed'
  ).length;
  const skippedCount = HISTORICAL_TRADES.filter(
    (t) => state.decisions[t.id] === 'skipped'
  ).length;
  const pendingCount = HISTORICAL_TRADES.length - executedCount - skippedCount;

  const activeTeams = TEAMS_1992.filter((t) =>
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
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xs font-semibold text-slate-500 tracking-wide">
            Simulation Season
          </h2>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            1991–2002
          </span>
        </div>

        <div className="space-y-0.5">
          {SEASONS.map((season) => {
            const isSelected = state.activeSeason === season.id;
            const seasonTrades = HISTORICAL_TRADES.filter((t) => t.season === season.id);
            const seasonExecuted = seasonTrades.filter(
              (t) => state.decisions[t.id] === 'executed'
            ).length;

            return (
              <button
                key={season.id}
                type="button"
                onClick={() => {
                  onSelectSeason(season.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-left text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{season.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ml-2 shrink-0 ${
                    isSelected ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {seasonExecuted}/{seasonTrades.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Decision Summary */}
      <div className="p-5 border-b border-slate-200">
        <h2 className="font-display text-xs font-semibold text-slate-500 tracking-wide mb-3">
          League Decisions
        </h2>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <div className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
              {executedCount}
            </div>
            <div className="text-xs text-slate-500">Executed</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-amber-700 tabular-nums">
              {pendingCount}
            </div>
            <div className="text-xs text-slate-500">Pending</div>
          </div>
          <div>
            <div className="font-mono text-lg font-semibold text-slate-600 tabular-nums">
              {skippedCount}
            </div>
            <div className="text-xs text-slate-500">Skipped</div>
          </div>
        </div>
        {state.customTrades.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Custom manual trades</span>
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {state.customTrades.length}
            </span>
          </div>
        )}
      </div>

      {/* Team Focus */}
      <div className="p-5 border-b border-slate-200">
        <label
          htmlFor="sidebar-team-filter"
          className="block font-display text-xs font-semibold text-slate-500 tracking-wide mb-2"
        >
          Filter Franchise
        </label>
        <select
          id="sidebar-team-filter"
          value={selectedTeamFilter}
          onChange={(e) => onSelectTeamFilter(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
        >
          <option value="ALL">All Franchises ({activeTeams.length})</option>
          {activeTeams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.id} — {team.city} {team.name}
            </option>
          ))}
        </select>
      </div>

      {/* Save Backup, Install & Baseline Reset */}
      <div className="p-5 mt-auto space-y-2">
        <div className="text-xs text-slate-500 mb-2">
          2K27 1991–92 Base Rosters stay locked. Auto-saved offline.
        </div>
        <PWAInstallButton variant="full" />
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import</span>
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
          <span>Reset to 2K27 Start</span>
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
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full overflow-y-auto">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
