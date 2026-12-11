import { Filter, Search, X } from 'lucide-react';
import { ReactNode, useState } from 'react';
import { usePrefs } from '../i18n/PreferencesContext';
import { useIsMobile } from '../hooks/useIsMobile';

interface FilterChip {
  label: string;
  onRemove: () => void;
}

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchPlaceholder: string;
  /** Active non-default filters shown as removable chips on mobile. */
  chips: FilterChip[];
  /** Number of non-default filters active (drives the badge count). */
  activeFilterCount: number;
  /** The filter controls to show when expanded (or always on desktop). */
  children: ReactNode;
  /** Results count line, e.g. "4 traspasos". */
  resultCount?: ReactNode;
  /** Hide the search input (for views that only need the filter toggle). */
  hideSearch?: boolean;
}

/**
 * Search bar with collapsible filters on mobile.
 * On phone: search + filter icon (with badge) + active-filter chips.
 * On tablet+: search + always-visible filter row.
 */
export function FilterBar({
  searchQuery,
  onSearchChange,
  searchPlaceholder,
  chips,
  activeFilterCount,
  children,
  resultCount,
  hideSearch,
}: FilterBarProps) {
  const { t } = usePrefs();
  const isMobile = useIsMobile();
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="space-y-2">
      {/* Search row */}
      <div className="flex items-center gap-2">
        {!hideSearch && (
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full h-10 pl-9 pr-8 rounded-md border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t('Clear search')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Filter toggle — phone only */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-label={t('Filters')}
            aria-expanded={filtersOpen}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-md border shrink-0 cursor-pointer transition-colors ${
              filtersOpen || activeFilterCount > 0
                ? 'border-red-700 bg-red-50 text-red-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-red-700 text-white text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Active filter chips — phone only, when filters are collapsed */}
      {isMobile && !filtersOpen && chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-50 text-red-700 text-[11px] font-medium cursor-pointer hover:bg-red-100"
            >
              {chip.label}
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}

      {/* Filter controls */}
      {(!isMobile || filtersOpen) && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}

      {/* Results count */}
      {resultCount && (
        <div className="text-xs text-slate-500 font-mono tabular-nums">{resultCount}</div>
      )}
    </div>
  );
}
