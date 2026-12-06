import React, { useMemo, useState } from 'react';
import { AlertTriangle, Bookmark, ExternalLink, FileText } from 'lucide-react';
import { BilingualText, stripBrackets } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { SearchFilterBar } from '../components/SearchFilterBar';

const PAPER_FILTERS = [
  { value: 'ALL', label: 'Zote [All Papers]' },
  { value: '336/1', label: '336/1 (Insha & Ufupisho)' },
  { value: '336/2', label: '336/2 (Ufahamu & Fasihi)' },
];

export const KaratasiPage: React.FC = () => {
  const { pastPapers, progress, toggleBookmarked } = useData();
  const [search, setSearch] = useState('');
  const [paperFilter, setPaperFilter] = useState('ALL');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pastPapers
      .filter((p) => p.published)
      .filter((p) => (paperFilter === 'ALL' ? true : p.paperNumber === paperFilter))
      .filter((p) => (bookmarksOnly ? progress.bookmarkedIds.includes(p.id) : true))
      .filter((p) => {
        if (!q) return true;
        const hay = `${p.title} ${stripBrackets(p.title)} ${p.year} ${p.term} ${p.source} ${p.paperNumber}`.toLowerCase();
        return hay.includes(q);
      });
  }, [pastPapers, paperFilter, bookmarksOnly, search, progress.bookmarkedIds]);

  return (
    <div className="space-y-5">
      <header className="space-y-1.5">
        <div className="kh-header-accent">
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            <BilingualText text="Karatasi za Zamani [Past Papers & Assessments]" mutedBracket />
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <BilingualText text="Mifano ya mitihani ya UNEB, majaribio ya shule na vidokezo vya mtahini [UNEB sample papers, school mocks, and examiner tips]." />
        </p>
      </header>

      <SearchFilterBar
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tafuta mwaka, karatasi (336/1)... [Search year, paper...]"
        filterOptions={PAPER_FILTERS}
        activeFilter={paperFilter}
        onFilterChange={setPaperFilter}
        showBookmarksOnly={bookmarksOnly}
        onToggleBookmarksOnly={() => setBookmarksOnly((v) => !v)}
      />

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-8 text-center space-y-2">
          <FileText className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            <BilingualText text="Hakuna karatasi iliyopatikana [No past papers found]." />
          </p>
        </div>
      ) : (
        <div className="grid gap-3.5">
          {filtered.map((paper, idx) => {
            const isSaved = progress.bookmarkedIds.includes(paper.id);
            return (
              <article
                key={paper.id}
                style={{ animationDelay: `${Math.min(idx * 60, 360)}ms` }}
                className="kh-rise kh-card rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 space-y-3.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120]">
                        {paper.paperNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-[#E2E8F0] dark:border-[#1E293B]">
                        {paper.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25">
                        <BilingualText text={paper.term} mutedBracket />
                      </span>
                    </div>
                    <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                      <BilingualText text={paper.title} />
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <BilingualText text="Chanzo [Source]:" mutedBracket />{' '}
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {paper.source}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmarked(paper.id)}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center shrink-0 ${
                      isSaved
                        ? 'bg-amber-500/15 border-amber-500/35 text-amber-600 dark:text-amber-400'
                        : 'bg-[#F8FAFC] dark:bg-[#0B1120]/60 border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                    aria-label="Bookmark paper"
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Examiner Tips */}
                <div className="rounded-xl bg-amber-500/8 dark:bg-amber-500/10 border border-amber-500/25 p-3.5 sm:p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <BilingualText text="Vidokezo vya Mtahini [Examiner Tips]" mutedBracket />
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <BilingualText text={paper.examinerTips} />
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={paper.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-emerald-400 text-white dark:text-[#0B1120] text-xs sm:text-sm font-semibold transition-colors min-h-[42px] en-inherit"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>
                      <BilingualText text="Fungua / Pakua Karatasi [Open / Download PDF]" />
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
