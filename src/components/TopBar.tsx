import { Menu, Plus, X } from 'lucide-react';

export type ActiveTab = 'queue' | 'retirements' | 'rosters' | 'log' | 'timeline';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenCustomTrade: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'queue', label: 'Trades' },
  { id: 'retirements', label: 'Retirements' },
  { id: 'rosters', label: 'League Rosters' },
  { id: 'log', label: 'Transaction Log' },
  { id: 'timeline', label: 'Era Setup' },
];

export function TopBar({
  activeTab,
  onSelectTab,
  onOpenCustomTrade,
  mobileMenuOpen,
  onToggleMobileMenu,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-red-700 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close season sidebar' : 'Open season sidebar'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('queue');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 truncate"
          >
            NBA 2K27 Franchise Guide
          </a>
        </div>

        {/* Zone 2: 5 concise single-line text navigation links (Desktop) */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-red-700 cursor-pointer ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[17px] h-0.5 bg-red-700"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCustomTrade}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 min-h-11 sm:min-h-10 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Custom Trade</span>
          </button>
        </div>
      </div>
    </header>
  );
}
