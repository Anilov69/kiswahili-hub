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
    <div className="space-y-5">
      <header className="space-y-1.5">
        <div className="kh-header-accent">
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            <BilingualText text="Benki ya Maswali [Question Bank & CBC Scenarios]" mutedBracket />
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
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
        <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-8 text-center space-y-2">
          <HelpCircle className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            <BilingualText text="Hakuna swali lililopatikana [No questions found]." />
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item, idx) => {
            const isGuideOpen = Boolean(revealedGuides[item.id]);
            const isDone = progress.completedIds.includes(item.id);
            const isSaved = progress.bookmarkedIds.includes(item.id);
            const chosen = quizChoices[item.id];

            return (
              <article
                key={item.id}
                style={{ animationDelay: `${Math.min(idx * 60, 360)}ms` }}
                className={`kh-rise kh-card rounded-2xl bg-white dark:bg-[#131C31] border p-4 sm:p-5 space-y-4 shadow-2xs ${
                  isDone
                    ? 'border-[#065F46]/40 dark:border-[#10B981]/45'
                    : 'border-[#E2E8F0] dark:border-[#1E293B]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        item.type === 'cbc_scenario'
                          ? 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25'
                          : 'bg-sky-500/10 text-sky-800 dark:text-sky-300 border-sky-500/25'
                      }`}
                    >
                      {item.type === 'cbc_scenario' ? 'CBC Scenario' : 'Quick Drill'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20">
                      {item.topic}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-[#E2E8F0] dark:border-[#1E293B]">
                      {item.level}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleBookmarked(item.id)}
                      className={`p-2 rounded-xl border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
                        isSaved
                          ? 'bg-amber-500/15 border-amber-500/35 text-amber-600 dark:text-amber-400'
                          : 'bg-[#F8FAFC] dark:bg-[#0B1120]/60 border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                      aria-label="Bookmark question"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompleted(item.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer min-h-[36px] inline-flex items-center gap-1.5 ${
                        isDone
                          ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] border-[#065F46] dark:border-[#10B981]'
                          : 'bg-[#F8FAFC] dark:bg-[#0B1120]/60 text-slate-700 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#065F46] dark:hover:border-[#10B981]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Imekamilika' : 'Kamilisha'}</span>
                    </button>
                  </div>
                </div>

                <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                  <BilingualText text={item.title} />
                </h2>

                {item.scenarioContext && (
                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120]/70 border border-[#E2E8F0] dark:border-[#1E293B] p-3.5 sm:p-4 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <BilingualText text="Muktadha [Real-Life Scenario]" mutedBracket />
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <BilingualText text={item.scenarioContext} />
                    </p>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#10B981]">
                    <BilingualText text="Jukumu / Swali [Task / Prompt]" mutedBracket />
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium text-[#0F172A] dark:text-[#F8FAFC] leading-relaxed">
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
                      let cls =
                        'bg-[#F8FAFC] dark:bg-[#0B1120]/70 border-[#E2E8F0] dark:border-[#1E293B] text-slate-800 dark:text-slate-200 hover:border-[#065F46] dark:hover:border-[#10B981]';
                      if (showResult) {
                        if (isCorrect)
                          cls =
                            'bg-emerald-500/10 dark:bg-[#10B981]/15 border-emerald-500 text-[#0F172A] dark:text-white font-medium';
                        else if (isSelected)
                          cls =
                            'bg-rose-500/10 border-rose-500/70 text-rose-900 dark:text-rose-200';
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
                      <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3.5 text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">
                        <BilingualText text={item.explanation} />
                      </div>
                    )}
                  </div>
                )}

                {/* Collapsible Marking Guide & Sample Approach */}
                {(item.markingGuide || item.sampleApproach) && (
                  <div className="pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleGuide(item.id)}
                      className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] dark:bg-[#10B981]/15 dark:hover:bg-[#10B981]/25 text-white dark:text-[#10B981] border border-transparent dark:border-[#10B981]/35 text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px] en-inherit"
                    >
                      <span className="inline-flex items-center gap-2 text-left">
                        {isGuideOpen ? (
                          <EyeOff className="w-4 h-4 shrink-0" />
                        ) : (
                          <Eye className="w-4 h-4 shrink-0" />
                        )}
                        <BilingualText
                          text={
                            isGuideOpen
                              ? 'Ficha Mwongozo wa Majibu [Hide Marking Guide]'
                              : 'Ona Mwongozo wa Majibu [View Marking Guide & Sample Approach]'
                          }
                        />
                      </span>
                      {isGuideOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {isGuideOpen && (
                      <div className="mt-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120]/80 border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 space-y-4">
                        {item.markingGuide && (
                          <div className="space-y-1.5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#10B981]">
                              <BilingualText text="Vigezo vya Usahihishaji [UNEB Scoring Breakdown]" mutedBracket />
                            </h3>
                            <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                              <BilingualText text={item.markingGuide} />
                            </p>
                          </div>
                        )}
                        {item.sampleApproach && (
                          <div className="space-y-1.5 border-t border-[#E2E8F0] dark:border-[#1E293B] pt-3.5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#10B981]">
                              <BilingualText text="Mfano wa Mwanzo wa Jibu [Sample Opening Approach]" mutedBracket />
                            </h3>
                            <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed bg-white dark:bg-[#131C31] rounded-xl p-3.5 border border-[#E2E8F0] dark:border-[#1E293B]">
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
