import { ArrowLeftRight, ClipboardList, Compass, UserMinus, Users } from 'lucide-react';
import { ActiveTab } from './TopBar';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const MOBILE_TABS: {
  id: ActiveTab;
  label: string;
  Icon: typeof ArrowLeftRight;
}[] = [
  { id: 'queue', label: 'Trades', Icon: ArrowLeftRight },
  { id: 'retirements', label: 'Retire', Icon: UserMinus },
  { id: 'rosters', label: 'Rosters', Icon: Users },
  { id: 'log', label: 'Log', Icon: ClipboardList },
  { id: 'timeline', label: 'Era Setup', Icon: Compass },
];

export function MobileBottomNav({
  activeTab,
  onSelectTab,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile primary navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`min-h-[44px] min-w-[44px] flex flex-col items-center justify-center transition-colors active:scale-[0.97] cursor-pointer ${
                isActive ? 'text-red-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon
                className="w-5 h-5 shrink-0"
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span
                className={`text-[11px] leading-none mt-1 whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
