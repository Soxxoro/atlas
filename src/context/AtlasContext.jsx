import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_PROFILE,
  INITIAL_ROADMAP_ITEMS,
  SAMPLE_RESULTS,
  calculateAssessmentResults,
  ASSESSMENT_QUESTIONS,
} from '../data/atlasData';

const AtlasContext = createContext(null);

export function AtlasProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('atlas-theme') || 'light';
    }
    return 'light';
  });

  const [wipeState, setWipeState] = useState({
    active: false,
    x: 0,
    y: 0,
    targetTheme: 'light',
  });

  const [activeRoute, setActiveRoute] = useState('landing');
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [answers, setAnswers] = useState({});
  const [assessmentCompleted, setAssessmentCompleted] = useState(false);
  const [results, setResults] = useState(SAMPLE_RESULTS);
  const [roadmapItems, setRoadmapItems] = useState(INITIAL_ROADMAP_ITEMS);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('atlas-theme', theme);
  }, [theme]);

  const addToast = useCallback((title, description = '', type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [{ id, title, description, type }, ...prev].slice(0, 5));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleThemeWithWipe = useCallback(
    (clientX, clientY) => {
      const nextTheme = theme === 'light' ? 'dark' : 'light';
      setWipeState({
        active: true,
        x: clientX ?? window.innerWidth - 60,
        y: clientY ?? 32,
        targetTheme: nextTheme,
      });

      setTimeout(() => {
        setTheme(nextTheme);
      }, 260);

      setTimeout(() => {
        setWipeState((prev) => ({ ...prev, active: false }));
      }, 750);
    },
    [theme]
  );

  const navigate = useCallback((route) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const saveProfile = useCallback(
    (newProfile) => {
      setProfile(newProfile);
      addToast('NGO Profile Saved', `${newProfile.orgName} details updated.`, 'success');
    },
    [addToast]
  );

  const setAnswer = useCallback((questionId, score) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  }, []);

  const completeAssessment = useCallback(() => {
    const computed = calculateAssessmentResults(answers);
    setResults(computed);
    setAssessmentCompleted(true);
    addToast(
      'Assessment Completed',
      `Your digital readiness score is ${computed.overallScore}/100 (${computed.maturityLevel}).`,
      'success'
    );
  }, [answers, addToast]);

  const updateRoadmapStatus = useCallback(
    (id, status) => {
      setRoadmapItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      const label =
        status === 'completed'
          ? 'Marked Completed'
          : status === 'in_progress'
          ? 'Moved to In Progress'
          : 'Reset to Not Started';
      addToast('Roadmap Updated', label, 'success');
    },
    [addToast]
  );

  const deleteRoadmapItem = useCallback(
    (id) => {
      setRoadmapItems((prev) => prev.filter((item) => item.id !== id));
      addToast('Action Removed', 'The roadmap item has been deleted.', 'info');
    },
    [addToast]
  );

  const assessmentProgressPct = Math.round(
    (Object.keys(answers).length / ASSESSMENT_QUESTIONS.length) * 100
  );

  const completedRoadmapCount = roadmapItems.filter((i) => i.status === 'completed').length;
  const roadmapProgressPct =
    roadmapItems.length > 0
      ? Math.round((completedRoadmapCount / roadmapItems.length) * 100)
      : 0;

  return (
    <AtlasContext.Provider
      value={{
        theme,
        wipeState,
        toggleThemeWithWipe,
        activeRoute,
        navigate,
        profile,
        saveProfile,
        answers,
        setAnswer,
        assessmentCompleted,
        completeAssessment,
        assessmentProgressPct,
        results,
        roadmapItems,
        setRoadmapItems,
        updateRoadmapStatus,
        deleteRoadmapItem,
        completedRoadmapCount,
        roadmapProgressPct,
        toasts,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
}

export function useAtlas() {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used inside AtlasProvider');
  return ctx;
}
