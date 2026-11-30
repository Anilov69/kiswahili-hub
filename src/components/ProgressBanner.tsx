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
    <section className="rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <h2 className="font-sans font-semibold text-sm sm:text-base text-slate-900">
            <BilingualText text="Maendeleo Yako ya Marudio [Your Revision Progress]" />
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedCount}/{totalTrackable} ({percent}%)
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-medium">
            <Bookmark className="w-3.5 h-3.5" />
            {bookmarkedCount}{' '}
            <span className="hidden xs:inline">
              <BilingualText text="Alamisho [Saved]" mutedBracket />
            </span>
          </span>
        </div>
      </div>

      <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-700 rounded-full transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500">
        <BilingualText text="Huhitaji akaunti—maendeleo yako yanahifadhiwa moja kwa moja kwenye kifaa chako [No login needed—your progress is saved directly on your device]." />
      </p>
    </section>
  );
};
