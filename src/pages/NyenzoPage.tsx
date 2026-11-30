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
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900">
          <BilingualText text="Nyenzo za Ziada [Extra Revision Materials]" />
        </h1>
        <p className="text-sm text-slate-600">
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
        <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2">
          <Layers className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700">
            <BilingualText text="Hakuna nyenzo zilizopatikana [No revision materials found]." />
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isSaved = progress.bookmarkedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-stone-200/90 p-5 space-y-3.5 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-900 border border-teal-200">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmarked(item.id)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
                        isSaved
                          ? 'bg-amber-50 border-amber-300 text-amber-700'
                          : 'bg-white border-stone-200 text-slate-500 hover:text-slate-800'
                      }`}
                      aria-label="Bookmark item"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      <BilingualText text={item.title} mutedBracket />
                    </p>
                    <h2 className="font-editorial text-lg font-bold text-slate-900">
                      <BilingualText text={item.termSw} />
                    </h2>
                  </div>

                  <div className="text-sm text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Maana [Meaning]: </strong>
                    <BilingualText text={item.meaning} />
                  </div>

                  <div className="rounded-xl bg-[#FAF9F5] border border-stone-200 p-3 text-sm text-slate-700">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      <BilingualText text="Matumizi [Usage Example]" />
                    </span>
                    <BilingualText text={item.usageExample} />
                  </div>
                </div>

                {item.examTip && (
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-xs text-emerald-950 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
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
