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
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900">
          <BilingualText text="Karatasi za Zamani [Past Papers & Assessments]" />
        </h1>
        <p className="text-sm text-slate-600">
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
        <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2">
          <FileText className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700">
            <BilingualText text="Hakuna karatasi iliyopatikana [No past papers found]." />
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((paper) => {
            const isSaved = progress.bookmarkedIds.includes(paper.id);
            return (
              <article
                key={paper.id}
                className="rounded-2xl bg-white border border-stone-200/90 p-5 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-900 text-white">
                        {paper.paperNumber}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-stone-100 text-slate-800">
                        {paper.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200">
                        <BilingualText text={paper.term} mutedBracket />
                      </span>
                    </div>
                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-slate-900">
                      <BilingualText text={paper.title} />
                    </h2>
                    <p className="text-xs text-slate-500">
                      Chanzo [Source]: <span className="font-medium text-slate-700">{paper.source}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmarked(paper.id)}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center ${
                      isSaved
                        ? 'bg-amber-50 border-amber-300 text-amber-700'
                        : 'bg-white border-stone-200 text-slate-500 hover:text-slate-800'
                    }`}
                    aria-label="Bookmark paper"
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Examiner Tips */}
                <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <BilingualText text="Vidokezo vya Mtahini [Examiner Tips]" />
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    <BilingualText text={paper.examinerTips} />
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={paper.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-medium transition-colors min-h-[44px]"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      <BilingualText text="Fungua / Pakua Karatasi [Open / Download PDF]" mutedBracket />
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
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
