import React, { useMemo, useState } from 'react';
import { Bookmark, Layers, Sparkles } from 'lucide-react';
import { BilingualText, stripBrackets } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { SearchFilterBar } from '../components/SearchFilterBar';

const CATEGORY_FILTERS = [
  { value: 'ALL', label: 'Zote [All]' },
  { value: 'Methali', label: 'Methali [Proverbs]' },
  { value: 'Nahau', label: 'Nahau [Idioms]' },
  { value: 'Msamiati', label: 'Msamiati [Vocabulary]' },
  { value: 'Checklist', label: 'Orodha [Exam Checklists]' },
];

export const NyenzoPage: React.FC = () => {
  const { extras, progress, toggleBookmarked } = useData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return extras
      .filter((e) => e.published)
      .filter((e) => (categoryFilter === 'ALL' ? true : e.category === categoryFilter))
      .filter((e) => (bookmarksOnly ? progress.bookmarkedIds.includes(e.id) : true))
      .filter((e) => {
        if (!q) return true;
        const hay = `${e.title} ${stripBrackets(e.title)} ${e.termSw} ${e.meaning} ${e.category}`.toLowerCase();
        return hay.includes(q);
      });
  }, [extras, categoryFilter, bookmarksOnly, search, progress.bookmarkedIds]);

  return (
    <div className="space-y-5">
      <header className="space-y-1.5">
        <div className="kh-header-accent">
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            <BilingualText text="Nyenzo za Ziada [Extra Revision Materials]" mutedBracket />
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <BilingualText text="Kadi za haraka za Methali, Nahau, Msamiati Muhimu na maandalizi ya mtihani [High-yield cards for Proverbs, Idioms, Core Vocabulary, and exam-day checklists]." />
        </p>
      </header>

      <SearchFilterBar
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tafuta methali, nahau, msamiati... [Search proverbs, idioms...]"
        filterOptions={CATEGORY_FILTERS}
        activeFilter={categoryFilter}
        onFilterChange={setCategoryFilter}
        showBookmarksOnly={bookmarksOnly}
        onToggleBookmarksOnly={() => setBookmarksOnly((v) => !v)}
      />

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-8 text-center space-y-2">
          <Layers className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            <BilingualText text="Hakuna nyenzo zilizopatikana [No revision materials found]." />
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((item, idx) => {
            const isSaved = progress.bookmarkedIds.includes(item.id);
            return (
              <article
                key={item.id}
                style={{ animationDelay: `${Math.min(idx * 60, 360)}ms` }}
                className="kh-rise kh-card rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 space-y-3.5 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmarked(item.id)}
                      className={`p-2 rounded-xl border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
                        isSaved
                          ? 'bg-amber-500/15 border-amber-500/35 text-amber-600 dark:text-amber-400'
                          : 'bg-[#F8FAFC] dark:bg-[#0B1120]/60 border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                      aria-label="Bookmark item"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <BilingualText text={item.title} mutedBracket />
                    </p>
                    <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                      <BilingualText text={item.termSw} />
                    </h2>
                  </div>

                  <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong className="text-[#0F172A] dark:text-white">
                      <BilingualText text="Maana [Meaning]:" mutedBracket />{' '}
                    </strong>
                    <BilingualText text={item.meaning} />
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120]/70 border border-[#E2E8F0] dark:border-[#1E293B] p-3 text-sm text-slate-700 dark:text-slate-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                      <BilingualText text="Matumizi [Usage Example]" mutedBracket />
                    </span>
                    <BilingualText text={item.usageExample} />
                  </div>
                </div>

                {item.examTip && (
                  <div className="rounded-xl bg-emerald-500/8 dark:bg-[#10B981]/10 border border-emerald-500/20 p-3 text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2 leading-relaxed">
                    <Sparkles className="w-4 h-4 text-[#065F46] dark:text-[#10B981] shrink-0 mt-0.5" />
                    <span>
                      <BilingualText text={item.examTip} />
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
