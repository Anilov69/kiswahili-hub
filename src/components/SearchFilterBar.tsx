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
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-stone-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/25 focus:border-emerald-700 transition-all min-h-[44px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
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
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer min-h-[44px] shrink-0 ${
              showBookmarksOnly
                ? 'bg-amber-100 text-amber-950 border-amber-300'
                : 'bg-white text-slate-700 border-stone-200 hover:border-stone-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${showBookmarksOnly ? 'fill-amber-600 text-amber-700' : ''}`} />
            <BilingualText text="Alamisho [Saved]" />
          </button>
        )}
      </div>

      {/* Horizontal Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {filterOptions.map((opt) => {
          const active = activeFilter === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onFilterChange(opt.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border transition-colors cursor-pointer min-h-[36px] ${
                active
                  ? 'bg-emerald-900 text-white border-emerald-900'
                  : 'bg-white text-slate-700 border-stone-200 hover:border-emerald-700/50'
              }`}
            >
              <BilingualText text={opt.label} mutedBracket />
            </button>
          );
        })}
      </div>
    </div>
  );
};
