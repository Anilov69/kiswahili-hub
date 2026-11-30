import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
} from 'lucide-react';
import { BilingualText, stripBrackets } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { SearchFilterBar } from '../components/SearchFilterBar';

const TYPE_FILTERS = [
  { value: 'ALL', label: 'Zote [All Questions]' },
  { value: 'cbc_scenario', label: 'Shughuli Jumuishi [CBC Scenarios]' },
  { value: 'quick_drill', label: 'Maswali ya Haraka [Quick Drills]' },
];

export const MaswaliPage: React.FC = () => {
  const { questions, progress, toggleCompleted, toggleBookmarked } = useData();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [revealedGuides, setRevealedGuides] = useState<Record<string, boolean>>({});
  const [quizChoices, setQuizChoices] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return questions
      .filter((item) => item.published)
      .filter((item) => (typeFilter === 'ALL' ? true : item.type === typeFilter))
      .filter((item) => (bookmarksOnly ? progress.bookmarkedIds.includes(item.id) : true))
      .filter((item) => {
        if (!q) return true;
        const hay = `${item.title} ${stripBrackets(item.title)} ${item.scenarioContext ?? ''} ${item.prompt} ${item.topic}`.toLowerCase();
        return hay.includes(q);
      });
  }, [questions, typeFilter, bookmarksOnly, search, progress.bookmarkedIds]);

  const toggleGuide = (id: string) => {
    setRevealedGuides((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900">
          <BilingualText text="Benki ya Maswali [Question Bank & CBC Scenarios]" />
        </h1>
        <p className="text-sm text-slate-600">
          <BilingualText text="Jaribu kwanza kujibu muktadha kabla ya kufungua mwongozo wa UNEB [Attempt the scenario first before revealing the UNEB marking guide]." />
        </p>
      </header>

      <SearchFilterBar
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tafuta swali, muktadha, mada... [Search scenarios & drills...]"
        filterOptions={TYPE_FILTERS}
        activeFilter={typeFilter}
        onFilterChange={setTypeFilter}
        showBookmarksOnly={bookmarksOnly}
        onToggleBookmarksOnly={() => setBookmarksOnly((v) => !v)}
      />

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2">
          <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700">
            <BilingualText text="Hakuna swali lililopatikana [No questions found]." />
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isGuideOpen = Boolean(revealedGuides[item.id]);
            const isDone = progress.completedIds.includes(item.id);
            const isSaved = progress.bookmarkedIds.includes(item.id);
            const chosen = quizChoices[item.id];

            return (
              <article
                key={item.id}
                className={`rounded-2xl bg-white border p-5 space-y-4 shadow-xs ${
                  isDone ? 'border-emerald-300' : 'border-stone-200/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        item.type === 'cbc_scenario'
                          ? 'bg-amber-50 text-amber-900 border-amber-200'
                          : 'bg-sky-50 text-sky-900 border-sky-200'
                      }`}
                    >
                      {item.type === 'cbc_scenario' ? 'CBC Scenario' : 'Quick Drill'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200">
                      {item.topic}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-stone-100 text-slate-700">
                      {item.level}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleBookmarked(item.id)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center ${
                        isSaved
                          ? 'bg-amber-50 border-amber-300 text-amber-700'
                          : 'bg-white border-stone-200 text-slate-500 hover:text-slate-800'
                      }`}
                      aria-label="Bookmark question"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompleted(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer min-h-[38px] inline-flex items-center gap-1.5 ${
                        isDone
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-white text-slate-700 border-stone-200 hover:border-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Imekamilika' : 'Kamilisha'}</span>
                    </button>
                  </div>
                </div>

                <h2 className="font-editorial text-lg sm:text-xl font-bold text-slate-900">
                  <BilingualText text={item.title} />
                </h2>

                {item.scenarioContext && (
                  <div className="rounded-xl bg-[#F3F1EA] border border-stone-200 p-4 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <BilingualText text="Muktadha [Real-Life Scenario]" />
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <BilingualText text={item.scenarioContext} />
                    </p>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    <BilingualText text="Jukumu / Swali [Task / Prompt]" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                    <BilingualText text={item.prompt} />
                  </p>
                </div>

                {/* Quick Drill Interactive Options */}
                {item.type === 'quick_drill' && item.quizOptions && item.quizOptions.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {item.quizOptions.map((opt, idx) => {
                      const isSelected = chosen === idx;
                      const isCorrect = idx === item.correctOptionIndex;
                      const showResult = chosen !== undefined;
                      let cls = 'bg-[#FAF9F5] border-stone-200 text-slate-800 hover:border-emerald-700';
                      if (showResult) {
                        if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                        else if (isSelected) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setQuizChoices((prev) => ({ ...prev, [item.id]: idx }))}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          <BilingualText text={opt} />
                        </button>
                      );
                    })}
                    {chosen !== undefined && item.explanation && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-950">
                        <BilingualText text={item.explanation} />
                      </div>
                    )}
                  </div>
                )}

                {/* Collapsible Marking Guide & Sample Approach */}
                {(item.markingGuide || item.sampleApproach) && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => toggleGuide(item.id)}
                      className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
                    >
                      <span className="inline-flex items-center gap-2">
                        {isGuideOpen ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        <BilingualText
                          text={
                            isGuideOpen
                              ? 'Ficha Mwongozo wa Majibu [Hide Marking Guide]'
                              : 'Ona Mwongozo wa Majibu [View Marking Guide & Sample Approach]'
                          }
                          mutedBracket
                        />
                      </span>
                      {isGuideOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {isGuideOpen && (
                      <div className="mt-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5 space-y-4">
                        {item.markingGuide && (
                          <div className="space-y-1.5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                              <BilingualText text="Vigezo vya Usahihishaji [UNEB Scoring Breakdown]" />
                            </h3>
                            <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                              <BilingualText text={item.markingGuide} />
                            </p>
                          </div>
                        )}
                        {item.sampleApproach && (
                          <div className="space-y-1.5 border-t border-emerald-200/80 pt-3">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                              <BilingualText text="Mfano wa Mwanzo wa Jibu [Sample Opening Approach]" />
                            </h3>
                            <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed bg-white rounded-xl p-3.5 border border-emerald-200/70">
                              <BilingualText text={item.sampleApproach} />
                            </p>
                          </div>
                        )}
                      </div>
                    )}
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
