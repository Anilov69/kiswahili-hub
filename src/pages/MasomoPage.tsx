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
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900">
            <BilingualText text="Masomo [Structured Lessons]" />
          </h1>
          <div className="inline-flex rounded-xl bg-white border border-stone-200 p-1">
            {(['ALL', 'S3', 'S4'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl === 'ALL' ? 'S3 & S4' : lvl}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-slate-600">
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
        <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700">
            <BilingualText text="Hakuna somo lililopatikana [No matching lessons found]." />
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lesson) => {
            const isExpanded = expandedId === lesson.id;
            const isDone = progress.completedIds.includes(lesson.id);
            const isSaved = progress.bookmarkedIds.includes(lesson.id);
            const chosenIdx = selectedAnswers[lesson.id];

            return (
              <article
                key={lesson.id}
                className={`rounded-2xl bg-white border transition-all ${
                  isDone ? 'border-emerald-300' : 'border-stone-200/90'
                } shadow-xs overflow-hidden`}
              >
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200">
                        {lesson.topic}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-stone-100 text-slate-700">
                        {lesson.level}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-700 text-white">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <BilingualText text="Imekamilika [Mastered]" mutedBracket />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleBookmarked(lesson.id)}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center ${
                          isSaved
                            ? 'bg-amber-50 border-amber-300 text-amber-700'
                            : 'bg-white border-stone-200 text-slate-500 hover:text-slate-800'
                        }`}
                        aria-label="Bookmark lesson"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompleted(lesson.id)}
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

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                    className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <h2 className="font-editorial text-lg sm:text-xl font-bold text-slate-900">
                        <BilingualText text={lesson.title} />
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <BilingualText text={lesson.summary} />
                      </p>
                    </div>
                    <span className="p-1.5 rounded-lg bg-stone-100 text-slate-600 shrink-0 mt-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-stone-200/80 bg-[#FAF9F5]/60 p-5 space-y-5">
                    {/* Key Takeaways */}
                    {lesson.takeaways.length > 0 && (
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-4 space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4 text-emerald-700" />
                          <BilingualText text="Mambo Muhimu [Key Takeaways]" />
                        </h3>
                        <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-5">
                          {lesson.takeaways.map((t, idx) => (
                            <li key={idx}>
                              <BilingualText text={t} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Main Explanation */}
                    <div className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
                      <BilingualText text={lesson.content} />
                    </div>

                    {/* Example Sentences */}
                    {lesson.examples.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          <BilingualText text="Mifano ya Sentensi [Example Sentences]" />
                        </h3>
                        <div className="grid gap-2.5">
                          {lesson.examples.map((ex, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-white border border-stone-200 p-3.5 space-y-1"
                            >
                              <p className="text-sm font-medium text-slate-900">
                                <BilingualText text={ex.sw} />
                              </p>
                              {ex.note && (
                                <p className="text-xs font-mono text-emerald-800">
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
                      <div className="rounded-xl bg-white border border-stone-200 p-4 space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                          <BilingualText text="Jaribio la Haraka [Quick Check-in]" />
                        </h3>
                        <p className="text-sm font-medium text-slate-900">
                          <BilingualText text={lesson.practice.question} />
                        </p>
                        <div className="grid gap-2">
                          {lesson.practice.options.map((opt, idx) => {
                            const isSelected = chosenIdx === idx;
                            const isCorrect = idx === lesson.practice!.correctIndex;
                            const showResult = chosenIdx !== undefined;
                            let btnStyle =
                              'bg-[#FAF9F5] border-stone-200 text-slate-800 hover:border-emerald-700';
                            if (showResult) {
                              if (isCorrect) {
                                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                              } else if (isSelected) {
                                btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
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
                          <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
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
