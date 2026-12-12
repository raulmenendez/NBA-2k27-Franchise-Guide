import { ClipboardList, Compass, Download, RotateCcw, Upload, X } from 'lucide-react';
import { useTeamLook } from '../teamLook';
import { ChangeEvent, useRef } from 'react';
import { ERA, TEAMS } from '../data/era';
import { LeagueLedgerState } from '../types/nba';
import { usePrefs } from '../i18n/PreferencesContext';
import { isTeamActiveInSeason } from '../utils/rosterEngine';
import { PWAInstallButton } from './PWAInstallButton';
import { LanguageToggle, TextSizeToggle, ThemeToggle } from './TopBar';

interface SidebarProps {
  state: LeagueLedgerState;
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
  const { t } = usePrefs();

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
      {/* Phone/tablet drawer: title + sections that have no tab in the bottom bar */}
      <div className="lg:hidden flex items-center justify-between px-5 pt-4 pb-2">
        <h2 className="font-display text-lg font-extrabold text-slate-900">{t('Menu')}</h2>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t('Close menu')}
          className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <nav className="lg:hidden px-3 pb-3 border-b border-slate-200" aria-label={t('Menu')}>
        {[
          { label: t('Transaction Log'), icon: ClipboardList, onClick: onOpenLog },
          { label: t('Era Setup'), icon: Compass, onClick: onOpenEraSetup },
        ].map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="w-full flex items-center gap-3 h-11 px-2 rounded-md text-[15px] font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <Icon className="w-5 h-5 text-slate-500" />
            {label}
          </button>
        ))}
      </nav>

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
        <div className="sm:hidden flex items-center justify-between gap-2 pb-3 mb-1 border-b border-slate-100">
          <LanguageToggle tone="light" />
          <TextSizeToggle tone="light" />
          <ThemeToggle tone="light" />
        </div>
        <div className="text-xs text-slate-500 mb-2">
          {t('2K {start} Base Rosters stay locked. Auto-saved offline.', { start: ERA.startLabel })}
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
          <span>{t('Reset to 2K Start')}</span>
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
