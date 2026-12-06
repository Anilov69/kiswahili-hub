import React from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { BilingualText } from '../context/TranslationContext';
import { useData } from '../context/DataContext';

export const ProgressBanner: React.FC = () => {
  const { lessons, questions, progress } = useData();

  const publishedLessons = lessons.filter((l) => l.published);
  const publishedQuestions = questions.filter((q) => q.published);
  const totalTrackable = publishedLessons.length + publishedQuestions.length;

  const trackableIds = new Set([
    ...publishedLessons.map((l) => l.id),
    ...publishedQuestions.map((q) => q.id),
  ]);

  const completedCount = progress.completedIds.filter((id) => trackableIds.has(id)).length;
  const bookmarkedCount = progress.bookmarkedIds.length;
  const percent = totalTrackable > 0 ? Math.round((completedCount / totalTrackable) * 100) : 0;

  return (
    <section className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-3.5 sm:p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-[#065F46] dark:text-[#10B981] shrink-0" />
          <h2 className="font-heading font-bold text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] truncate">
            <BilingualText text="Maendeleo ya Marudio [Revision Progress]" mutedBracket />
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs shrink-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20 font-semibold font-mono text-[11px]">
            {completedCount}/{totalTrackable} ({percent}%)
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 font-medium text-[11px]">
            <Bookmark className="w-3 h-3" />
            <span>{bookmarkedCount}</span>
          </span>
        </div>
      </div>

      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#065F46] to-emerald-500 dark:from-[#10B981] dark:to-emerald-300 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.max(percent, percent > 0 ? 3 : 0)}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Revision progress"
        />
      </div>
    </section>
  );
};
