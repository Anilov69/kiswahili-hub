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
      <div className="py-16 text-center text-sm text-slate-500">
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
    <div className="space-y-6">
      {/* Top Admin Bar */}
      <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
              Admin Content Studio
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-100 text-emerald-900 border border-emerald-200">
              {storageMode === 'cloud' ? 'Supabase Cloud' : 'Local Testing Mode'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Signed in as <strong className="text-slate-900">{adminUser.name}</strong> ({adminUser.email})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddClick}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer min-h-[42px]"
          >
            <Plus className="w-4 h-4" />
            <span>Add New</span>
          </button>

          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-slate-700 text-sm font-medium cursor-pointer min-h-[42px]"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border transition-colors cursor-pointer min-h-[42px] ${
                active
                  ? 'bg-emerald-900 text-white border-emerald-900'
                  : 'bg-white text-slate-700 border-stone-200 hover:border-emerald-700/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                  active ? 'bg-emerald-800 text-emerald-50' : 'bg-stone-100 text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content Lists */}
      <div className="space-y-3">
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
  <div className="rounded-2xl bg-white border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
    <div className="space-y-1 min-w-0">
      <div className="flex items-center gap-2">
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
            published
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-stone-100 text-slate-600 border-stone-200'
          }`}
        >
          {published ? 'Published' : 'Draft'}
        </span>
        <span className="text-xs text-slate-500 truncate">
          <BilingualText text={meta} mutedBracket />
        </span>
      </div>
      <h3 className="font-semibold text-sm sm:text-base text-slate-900">
        <BilingualText text={title} />
      </h3>
    </div>

    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={onTogglePublish}
        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-stone-200 text-xs font-medium text-slate-700 hover:bg-stone-50 cursor-pointer"
      >
        {published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        <span>{published ? 'Unpublish' : 'Publish'}</span>
      </button>
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-stone-200 text-xs font-medium text-slate-700 hover:bg-stone-50 cursor-pointer"
      >
        <Edit3 className="w-3.5 h-3.5" />
        <span>Edit</span>
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-rose-200 text-xs font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
        aria-label="Delete item"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);
