import React from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { BilingualText } from '../context/TranslationContext';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  filterOptions: { value: string; label: string }[];
  activeFilter: string;
  onFilterChange: (value: string) => void;
  showBookmarksOnly?: boolean;
  onToggleBookmarksOnly?: () => void;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  searchPlaceholder,
  filterOptions,
  activeFilter,
  onFilterChange,
  showBookmarksOnly = false,
  onToggleBookmarksOnly,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#065F46]/20 dark:focus:ring-[#10B981]/25 focus:border-[#065F46] dark:focus:border-[#10B981] hover:border-slate-300 dark:hover:border-slate-600 transition-all min-h-[42px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {onToggleBookmarksOnly && (
          <button
            type="button"
            onClick={onToggleBookmarksOnly}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer min-h-[42px] shrink-0 ${
              showBookmarksOnly
                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35'
                : 'bg-white dark:bg-[#131C31] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${
                showBookmarksOnly ? 'fill-amber-500 text-amber-600 dark:text-amber-400' : ''
              }`}
            />
            <span className="hidden xs:inline">
              <BilingualText text="Alamisho [Saved]" mutedBracket />
            </span>
          </button>
        )}
      </div>

      {/* Horizontal Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {filterOptions.map((opt) => {
          const active = activeFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onFilterChange(opt.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer min-h-[34px] ${
                active
                  ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] border-[#065F46] dark:border-[#10B981] en-inherit'
                  : 'bg-white dark:bg-[#131C31] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#065F46]/40 dark:hover:border-[#10B981]/40'
              }`}
            >
              <BilingualText text={opt.label} mutedBracket={!active} />
            </button>
          );
        })}
      </div>
    </div>
  );
};
