import React, { useState } from 'react';
import {
  BookOpen,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Layers,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { BilingualText } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { AdminAuthCard } from '../components/admin/AdminAuthCard';
import {
  ExtraEditorModal,
  LessonEditorModal,
  PastPaperEditorModal,
  QuestionEditorModal,
} from '../components/admin/AdminEditors';
import type {
  ExtraMaterial,
  Lesson,
  ModuleKey,
  PastPaper,
  QuestionItem,
} from '../types/curriculum';

export const AdminPage: React.FC = () => {
  const {
    adminUser,
    authLoading,
    signOut,
    storageMode,
    lessons,
    questions,
    pastPapers,
    extras,
    saveLesson,
    deleteLesson,
    saveQuestion,
    deleteQuestion,
    savePastPaper,
    deletePastPaper,
    saveExtra,
    deleteExtra,
  } = useData();

  const [activeTab, setActiveTab] = useState<ModuleKey>('lessons');
  const [editingLesson, setEditingLesson] = useState<Lesson | null | undefined>(undefined);
  const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null | undefined>(
    undefined
  );
  const [editingPaper, setEditingPaper] = useState<PastPaper | null | undefined>(undefined);
  const [editingExtra, setEditingExtra] = useState<ExtraMaterial | null | undefined>(undefined);

  if (authLoading) {
    return (
      <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        Checking admin session...
      </div>
    );
  }

  if (!adminUser) {
    return <AdminAuthCard />;
  }

  const tabs: { key: ModuleKey; label: string; count: number; icon: React.ElementType }[] = [
    { key: 'lessons', label: 'Masomo', count: lessons.length, icon: BookOpen },
    { key: 'questions', label: 'Maswali & CBC', count: questions.length, icon: HelpCircle },
    { key: 'past_papers', label: 'Karatasi', count: pastPapers.length, icon: FileText },
    { key: 'extras', label: 'Nyenzo', count: extras.length, icon: Layers },
  ];

  const handleAddClick = () => {
    if (activeTab === 'lessons') setEditingLesson(null);
    else if (activeTab === 'questions') setEditingQuestion(null);
    else if (activeTab === 'past_papers') setEditingPaper(null);
    else setEditingExtra(null);
  };

  return (
    <div className="space-y-5">
      {/* Top Admin Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-heading text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Admin Content Studio
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20">
              {storageMode === 'cloud' ? 'Supabase Cloud' : 'Local Testing Mode'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Signed in as{' '}
            <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{adminUser.name}</strong> (
            {adminUser.email})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddClick}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-emerald-400 text-white dark:text-[#0B1120] text-xs sm:text-sm font-heading font-bold cursor-pointer min-h-[40px]"
          >
            <Plus className="w-4 h-4" />
            <span>Add New</span>
          </button>

          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium cursor-pointer min-h-[40px]"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-colors cursor-pointer min-h-[40px] ${
                active
                  ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] border-[#065F46] dark:border-[#10B981]'
                  : 'bg-white dark:bg-[#131C31] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#065F46]/40 dark:hover:border-[#10B981]/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] font-mono ${
                  active
                    ? 'bg-white/20 dark:bg-[#0B1120]/20 text-white dark:text-[#0B1120]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content Lists */}
      <div className="space-y-2.5">
        {activeTab === 'lessons' &&
          lessons.map((l) => (
            <AdminItemRow
              key={l.id}
              title={l.title}
              meta={`${l.topic} • ${l.level}`}
              published={l.published}
              onTogglePublish={() => void saveLesson({ ...l, published: !l.published })}
              onEdit={() => setEditingLesson(l)}
              onDelete={() => {
                if (window.confirm('Delete this lesson?')) void deleteLesson(l.id);
              }}
            />
          ))}

        {activeTab === 'questions' &&
          questions.map((q) => (
            <AdminItemRow
              key={q.id}
              title={q.title}
              meta={`${q.type === 'cbc_scenario' ? 'CBC Scenario' : 'Quick Drill'} • ${q.topic} • ${q.level}`}
              published={q.published}
              onTogglePublish={() => void saveQuestion({ ...q, published: !q.published })}
              onEdit={() => setEditingQuestion(q)}
              onDelete={() => {
                if (window.confirm('Delete this question?')) void deleteQuestion(q.id);
              }}
            />
          ))}

        {activeTab === 'past_papers' &&
          pastPapers.map((p) => (
            <AdminItemRow
              key={p.id}
              title={p.title}
              meta={`${p.paperNumber} • ${p.year} • ${p.source}`}
              published={p.published}
              onTogglePublish={() => void savePastPaper({ ...p, published: !p.published })}
              onEdit={() => setEditingPaper(p)}
              onDelete={() => {
                if (window.confirm('Delete this past paper?')) void deletePastPaper(p.id);
              }}
            />
          ))}

        {activeTab === 'extras' &&
          extras.map((e) => (
            <AdminItemRow
              key={e.id}
              title={e.termSw}
              meta={`${e.category} • ${e.title}`}
              published={e.published}
              onTogglePublish={() => void saveExtra({ ...e, published: !e.published })}
              onEdit={() => setEditingExtra(e)}
              onDelete={() => {
                if (window.confirm('Delete this item?')) void deleteExtra(e.id);
              }}
            />
          ))}
      </div>

      {/* Modals */}
      {editingLesson !== undefined && (
        <LessonEditorModal
          initial={editingLesson}
          onSave={saveLesson}
          onClose={() => setEditingLesson(undefined)}
        />
      )}
      {editingQuestion !== undefined && (
        <QuestionEditorModal
          initial={editingQuestion}
          onSave={saveQuestion}
          onClose={() => setEditingQuestion(undefined)}
        />
      )}
      {editingPaper !== undefined && (
        <PastPaperEditorModal
          initial={editingPaper}
          onSave={savePastPaper}
          onClose={() => setEditingPaper(undefined)}
        />
      )}
      {editingExtra !== undefined && (
        <ExtraEditorModal
          initial={editingExtra}
          onSave={saveExtra}
          onClose={() => setEditingExtra(undefined)}
        />
      )}
    </div>
  );
};

const AdminItemRow: React.FC<{
  title: string;
  meta: string;
  published: boolean;
  onTogglePublish: () => void;
  onEdit: () => void;
  onDelete: () => void;
}> = ({ title, meta, published, onTogglePublish, onEdit, onDelete }) => (
  <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
    <div className="space-y-1 min-w-0">
      <div className="flex items-center gap-2">
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
            published
              ? 'bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border-emerald-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#1E293B]'
          }`}
        >
          {published ? 'Published' : 'Draft'}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
          <BilingualText text={meta} mutedBracket />
        </span>
      </div>
      <h3 className="font-heading font-bold text-sm sm:text-base text-[#0F172A] dark:text-[#F8FAFC]">
        <BilingualText text={title} />
      </h3>
    </div>

    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={onTogglePublish}
        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]/60 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
      >
        {published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        <span>{published ? 'Unpublish' : 'Publish'}</span>
      </button>
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]/60 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
      >
        <Edit3 className="w-3.5 h-3.5" />
        <span>Edit</span>
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/8 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-500/15 cursor-pointer"
        aria-label="Delete item"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);
