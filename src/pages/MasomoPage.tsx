import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import { BilingualText, stripBrackets } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { SearchFilterBar } from '../components/SearchFilterBar';

const TOPIC_FILTERS = [
  { value: 'ALL', label: 'Zote [All Topics]' },
  { value: 'Sarufi', label: 'Sarufi [Grammar]' },
  { value: 'Insha', label: 'Insha [Composition]' },
  { value: 'Ufahamu', label: 'Ufahamu [Comprehension]' },
  { value: 'Ufupisho', label: 'Ufupisho [Summary]' },
  { value: 'Tafsiri', label: 'Tafsiri [Translation]' },
  { value: 'Fasihi', label: 'Fasihi [Literature]' },
  { value: 'Kusikiliza na Kuzungumza', label: 'Mazungumzo [Speaking]' },
];

export const MasomoPage: React.FC = () => {
  const { lessons, progress, toggleCompleted, toggleBookmarked } = useData();
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'S3' | 'S4'>('ALL');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(() => lessons[0]?.id ?? null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lessons
      .filter((l) => l.published)
      .filter((l) => (topicFilter === 'ALL' ? true : l.topic === topicFilter))
      .filter((l) =>
        levelFilter === 'ALL' ? true : l.level === levelFilter || l.level === 'S3-S4'
      )
      .filter((l) => (bookmarksOnly ? progress.bookmarkedIds.includes(l.id) : true))
      .filter((l) => {
        if (!q) return true;
        const haystack = `${l.title} ${stripBrackets(l.title)} ${l.summary} ${l.content} ${l.topic}`.toLowerCase();
        return haystack.includes(q);
      });
  }, [lessons, topicFilter, levelFilter, bookmarksOnly, search, progress.bookmarkedIds]);

  return (
    <div className="space-y-5">
      <header className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="kh-header-accent">
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              <BilingualText text="Masomo [Structured Lessons]" mutedBracket />
            </h1>
          </div>
          <div className="inline-flex rounded-xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-1">
            {(['ALL', 'S3', 'S4'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                {lvl === 'ALL' ? 'S3 & S4' : lvl}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <BilingualText text="Mada zilizopangwa kwa muhtasari wa NCDC / UNEB [Topics structured around the NCDC / UNEB syllabus]." />
        </p>
      </header>

      <SearchFilterBar
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tafuta somo, ngeli, insha... [Search lessons...]"
        filterOptions={TOPIC_FILTERS}
        activeFilter={topicFilter}
        onFilterChange={setTopicFilter}
        showBookmarksOnly={bookmarksOnly}
        onToggleBookmarksOnly={() => setBookmarksOnly((v) => !v)}
      />

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-8 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            <BilingualText text="Hakuna somo lililopatikana [No matching lessons found]." />
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((lesson, idx) => {
            const isExpanded = expandedId === lesson.id;
            const isDone = progress.completedIds.includes(lesson.id);
            const isSaved = progress.bookmarkedIds.includes(lesson.id);
            const chosenIdx = selectedAnswers[lesson.id];

            return (
              <article
                key={lesson.id}
                style={{ animationDelay: `${Math.min(idx * 60, 360)}ms` }}
                className={`kh-rise kh-card rounded-2xl bg-white dark:bg-[#131C31] border transition-all ${
                  isDone
                    ? 'border-[#065F46]/40 dark:border-[#10B981]/45'
                    : 'border-[#E2E8F0] dark:border-[#1E293B]'
                } shadow-2xs overflow-hidden`}
              >
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20">
                        {lesson.topic}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-[#E2E8F0] dark:border-[#1E293B]">
                        {lesson.level}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#065F46] dark:bg-[#10B981]/20 text-white dark:text-[#10B981] en-inherit">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <BilingualText text="Imekamilika [Mastered]" mutedBracket />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleBookmarked(lesson.id)}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
                          isSaved
                            ? 'bg-amber-500/15 border-amber-500/35 text-amber-600 dark:text-amber-400'
                            : 'bg-[#F8FAFC] dark:bg-[#0B1120]/60 border-[#E2E8F0] dark:border-[#1E293B] text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                        aria-label="Bookmark lesson"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompleted(lesson.id)}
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

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                    className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                        <BilingualText text={lesson.title} />
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <BilingualText text={lesson.summary} />
                      </p>
                    </div>
                    <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC]/80 dark:bg-[#0B1120]/50 p-4 sm:p-5 space-y-4">
                    {/* Key Takeaways */}
                    {lesson.takeaways.length > 0 && (
                      <div className="rounded-xl bg-emerald-500/8 dark:bg-[#10B981]/10 border border-emerald-500/20 p-3.5 sm:p-4 space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#10B981] flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4 shrink-0" />
                          <BilingualText text="Mambo Muhimu [Key Takeaways]" mutedBracket />
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#0F172A] dark:text-slate-200 list-disc pl-5">
                          {lesson.takeaways.map((t, idx) => (
                            <li key={idx} className="leading-relaxed">
                              <BilingualText text={t} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Main Explanation */}
                    <div className="space-y-2 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      <BilingualText text={lesson.content} />
                    </div>

                    {/* Example Sentences */}
                    {lesson.examples.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <BilingualText text="Mifano ya Sentensi [Example Sentences]" mutedBracket />
                        </h3>
                        <div className="grid gap-2">
                          {lesson.examples.map((ex, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-3.5 space-y-1"
                            >
                              <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                                <BilingualText text={ex.sw} />
                              </p>
                              {ex.note && (
                                <p className="text-xs font-mono text-[#065F46] dark:text-[#10B981]">
                                  <BilingualText text={ex.note} mutedBracket />
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Practice Check-in */}
                    {lesson.practice && (
                      <div className="rounded-xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                          <BilingualText text="Jaribio la Haraka [Quick Check-in]" mutedBracket />
                        </h3>
                        <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                          <BilingualText text={lesson.practice.question} />
                        </p>
                        <div className="grid gap-2">
                          {lesson.practice.options.map((opt, idx) => {
                            const isSelected = chosenIdx === idx;
                            const isCorrect = idx === lesson.practice!.correctIndex;
                            const showResult = chosenIdx !== undefined;
                            let btnStyle =
                              'bg-[#F8FAFC] dark:bg-[#0B1120]/70 border-[#E2E8F0] dark:border-[#1E293B] text-slate-800 dark:text-slate-200 hover:border-[#065F46] dark:hover:border-[#10B981]';
                            if (showResult) {
                              if (isCorrect) {
                                btnStyle =
                                  'bg-emerald-500/10 dark:bg-[#10B981]/15 border-emerald-500 text-[#0F172A] dark:text-white font-medium';
                              } else if (isSelected) {
                                btnStyle =
                                  'bg-rose-500/10 border-rose-500/70 text-rose-900 dark:text-rose-200';
                              }
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({ ...prev, [lesson.id]: idx }))
                                }
                                className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer ${btnStyle}`}
                              >
                                <BilingualText text={opt} />
                              </button>
                            );
                          })}
                        </div>
                        {chosenIdx !== undefined && (
                          <p className="text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3 leading-relaxed">
                            <BilingualText text={lesson.practice.explanation} />
                          </p>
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
