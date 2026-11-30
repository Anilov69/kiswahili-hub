import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchExtras,
  fetchLessons,
  fetchPastPapers,
  fetchQuestions,
  getCurrentAdmin,
  loadStudentProgress,
  removeExtra,
  removeLesson,
  removePastPaper,
  removeQuestion,
  saveStudentProgress,
  signInAdminInstant,
  signOutAdmin,
  signUpAdminInstant,
  upsertExtra,
  upsertLesson,
  upsertPastPaper,
  upsertQuestion,
} from '../services/contentService';
import { isCloudEnabled } from '../services/supabaseClient';
import type {
  AdminUser,
  ExtraMaterial,
  Lesson,
  PastPaper,
  QuestionItem,
  StudentProgress,
} from '../types/curriculum';

interface DataContextValue {
  lessons: Lesson[];
  questions: QuestionItem[];
  pastPapers: PastPaper[];
  extras: ExtraMaterial[];
  loading: boolean;
  storageMode: 'cloud' | 'local';
  progress: StudentProgress;
  toggleCompleted: (id: string) => void;
  toggleBookmarked: (id: string) => void;
  adminUser: AdminUser | null;
  authLoading: boolean;
  signInAdmin: (email: string, password: string) => Promise<void>;
  signUpAdmin: (email: string, password: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
  saveLesson: (lesson: Lesson) => Promise<void>;
  deleteLesson: (id: string) => Promise<void>;
  saveQuestion: (item: QuestionItem) => Promise<void>;
  deleteQuestion: (id: string) => Promise<void>;
  savePastPaper: (paper: PastPaper) => Promise<void>;
  deletePastPaper: (id: string) => Promise<void>;
  saveExtra: (extra: ExtraMaterial) => Promise<void>;
  deleteExtra: (id: string) => Promise<void>;
  refreshAll: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [pastPapers, setPastPapers] = useState<PastPaper[]>([]);
  const [extras, setExtras] = useState<ExtraMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<StudentProgress>(() => loadStudentProgress());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    try {
      const [l, q, p, e] = await Promise.all([
        fetchLessons(),
        fetchQuestions(),
        fetchPastPapers(),
        fetchExtras(),
      ]);
      setLessons(l);
      setQuestions(q);
      setPastPapers(p);
      setExtras(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll();
    void (async () => {
      try {
        const user = await getCurrentAdmin();
        setAdminUser(user);
      } finally {
        setAuthLoading(false);
      }
    })();
  }, [refreshAll]);

  const toggleCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedIds.includes(id);
      const next: StudentProgress = {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((item) => item !== id)
          : [...prev.completedIds, id],
      };
      saveStudentProgress(next);
      return next;
    });
  }, []);

  const toggleBookmarked = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      const next: StudentProgress = {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((item) => item !== id)
          : [...prev.bookmarkedIds, id],
      };
      saveStudentProgress(next);
      return next;
    });
  }, []);

  const signInAdmin = async (email: string, password: string) => {
    const user = await signInAdminInstant(email, password);
    setAdminUser(user);
  };

  const signUpAdmin = async (email: string, password: string, name?: string) => {
    const user = await signUpAdminInstant(email, password, name);
    setAdminUser(user);
  };

  const signOut = async () => {
    await signOutAdmin();
    setAdminUser(null);
  };

  const saveLesson = async (lesson: Lesson) => {
    const next = await upsertLesson(lesson);
    setLessons(next);
  };

  const deleteLesson = async (id: string) => {
    const next = await removeLesson(id);
    setLessons(next);
  };

  const saveQuestion = async (item: QuestionItem) => {
    const next = await upsertQuestion(item);
    setQuestions(next);
  };

  const deleteQuestion = async (id: string) => {
    const next = await removeQuestion(id);
    setQuestions(next);
  };

  const savePastPaper = async (paper: PastPaper) => {
    const next = await upsertPastPaper(paper);
    setPastPapers(next);
  };

  const deletePastPaper = async (id: string) => {
    const next = await removePastPaper(id);
    setPastPapers(next);
  };

  const saveExtra = async (extra: ExtraMaterial) => {
    const next = await upsertExtra(extra);
    setExtras(next);
  };

  const deleteExtra = async (id: string) => {
    const next = await removeExtra(id);
    setExtras(next);
  };

  return (
    <DataContext.Provider
      value={{
        lessons,
        questions,
        pastPapers,
        extras,
        loading,
        storageMode: isCloudEnabled ? 'cloud' : 'local',
        progress,
        toggleCompleted,
        toggleBookmarked,
        adminUser,
        authLoading,
        signInAdmin,
        signUpAdmin,
        signOut,
        saveLesson,
        deleteLesson,
        saveQuestion,
        deleteQuestion,
        savePastPaper,
        deletePastPaper,
        saveExtra,
        deleteExtra,
        refreshAll,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
