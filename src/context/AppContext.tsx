import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityItem,
  AppSettings,
  FlashcardItem,
  initialActivities,
  initialFlashcards,
  initialMaterials,
  initialQuizSets,
  initialSchedule,
  initialSettings,
  initialStudentProfile,
  QuizSet,
  ScheduleSession,
  StudentProfile,
  StudyMaterial,
} from '../data/studyData';

interface ToastMessage {
  id: string;
  text: string;
}

interface AppContextValue {
  isAuthenticated: boolean;
  login: (email: string, name?: string) => void;
  signup: (payload: { name: string; email: string; program: string }) => void;
  logout: () => void;
  profile: StudentProfile;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  materials: StudyMaterial[];
  addMaterial: (material: Omit<StudyMaterial, 'id' | 'uploadedAt' | 'status'>) => void;
  removeMaterial: (id: string) => void;
  clearMaterials: () => void;
  flashcards: FlashcardItem[];
  toggleFlashcardMastered: (id: string) => void;
  addFlashcard: (card: Omit<FlashcardItem, 'id' | 'mastered'>) => void;
  quizzes: QuizSet[];
  recordQuizScore: (quizId: string, score: number) => void;
  schedule: ScheduleSession[];
  toggleSessionComplete: (id: string) => void;
  addScheduleSession: (session: Omit<ScheduleSession, 'id' | 'completed'>) => void;
  activities: ActivityItem[];
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetDemoData: () => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const STORAGE_KEY = 'studyai_app_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  profile: StudentProfile;
  materials: StudyMaterial[];
  flashcards: FlashcardItem[];
  quizzes: QuizSet[];
  schedule: ScheduleSession[];
  activities: ActivityItem[];
  settings: AppSettings;
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        isAuthenticated: true,
        profile: initialStudentProfile,
        materials: initialMaterials,
        flashcards: initialFlashcards,
        quizzes: initialQuizSets,
        schedule: initialSchedule,
        activities: initialActivities,
        settings: initialSettings,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      isAuthenticated: parsed.isAuthenticated ?? true,
      profile: { ...initialStudentProfile, ...parsed.profile },
      materials: Array.isArray(parsed.materials) ? parsed.materials : initialMaterials,
      flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : initialFlashcards,
      quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : initialQuizSets,
      schedule: Array.isArray(parsed.schedule) ? parsed.schedule : initialSchedule,
      activities: Array.isArray(parsed.activities) ? parsed.activities : initialActivities,
      settings: { ...initialSettings, ...parsed.settings },
    };
  } catch {
    return {
      isAuthenticated: true,
      profile: initialStudentProfile,
      materials: initialMaterials,
      flashcards: initialFlashcards,
      quizzes: initialQuizSets,
      schedule: initialSchedule,
      activities: initialActivities,
      settings: initialSettings,
    };
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  }, [state]);

  const showToast = (text: string) => {
    const id = String(Date.now());
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  };

  const pushActivity = (
    activities: ActivityItem[],
    action: string,
    subject: string,
    detail: string,
    route: string,
  ): ActivityItem[] => {
    const entry: ActivityItem = {
      id: `act-${Date.now()}`,
      action,
      subject,
      detail,
      timestamp: 'Just now',
      route,
    };
    return [entry, ...activities].slice(0, 6);
  };

  const login = (email: string, name?: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      profile: {
        ...prev.profile,
        email: email.trim(),
        name: name?.trim() ? name.trim() : prev.profile.name,
      },
    }));
    showToast('Signed in to StudyAI workspace.');
  };

  const signup = ({ name, email, program }: { name: string; email: string; program: string }) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      profile: {
        ...prev.profile,
        name: name.trim(),
        email: email.trim(),
        program: program.trim() || prev.profile.program,
      },
    }));
    showToast('Student account preview created.');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Signed out of session.');
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
      activities: pushActivity(
        prev.activities,
        'Updated profile details',
        'Account',
        'Saved changes to student profile',
        '/profile',
      ),
    }));
    showToast('Profile saved.');
  };

  const addMaterial = (material: Omit<StudyMaterial, 'id' | 'uploadedAt' | 'status'>) => {
    const newItem: StudyMaterial = {
      ...material,
      id: `mat-${Date.now()}`,
      uploadedAt: 'Just now',
      status: 'Ready for preview',
    };
    setState((prev) => ({
      ...prev,
      materials: [newItem, ...prev.materials],
      activities: pushActivity(
        prev.activities,
        'Added study material',
        material.subject,
        `${material.title} (${material.fileType})`,
        '/materials',
      ),
    }));
    showToast(`Added "${material.title}" to library.`);
  };

  const removeMaterial = (id: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== id),
    }));
    showToast('Material removed.');
  };

  const clearMaterials = () => {
    setState((prev) => ({ ...prev, materials: [] }));
    showToast('Cleared materials list.');
  };

  const toggleFlashcardMastered = (id: string) => {
    setState((prev) => ({
      ...prev,
      flashcards: prev.flashcards.map((card) =>
        card.id === id ? { ...card, mastered: !card.mastered } : card,
      ),
    }));
  };

  const addFlashcard = (card: Omit<FlashcardItem, 'id' | 'mastered'>) => {
    const item: FlashcardItem = {
      ...card,
      id: `fc-${Date.now()}`,
      mastered: false,
    };
    setState((prev) => ({
      ...prev,
      flashcards: [item, ...prev.flashcards],
      activities: pushActivity(
        prev.activities,
        'Created flashcard',
        card.subject,
        card.deck,
        '/flashcards',
      ),
    }));
    showToast('Flashcard added to deck.');
  };

  const recordQuizScore = (quizId: string, score: number) => {
    setState((prev) => {
      const target = prev.quizzes.find((q) => q.id === quizId);
      return {
        ...prev,
        quizzes: prev.quizzes.map((q) => (q.id === quizId ? { ...q, lastScore: score } : q)),
        activities: target
          ? pushActivity(
              prev.activities,
              'Completed practice quiz',
              target.subject,
              `Scored ${score}% on ${target.title}`,
              '/quizzes',
            )
          : prev.activities,
      };
    });
    showToast(`Quiz saved: ${score}% score.`);
  };

  const toggleSessionComplete = (id: string) => {
    setState((prev) => ({
      ...prev,
      schedule: prev.schedule.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s)),
    }));
  };

  const addScheduleSession = (session: Omit<ScheduleSession, 'id' | 'completed'>) => {
    const item: ScheduleSession = {
      ...session,
      id: `sch-${Date.now()}`,
      completed: false,
    };
    setState((prev) => ({
      ...prev,
      schedule: [...prev.schedule, item],
      activities: pushActivity(
        prev.activities,
        'Scheduled study block',
        session.subject,
        `${session.day}, ${session.timeRange}`,
        '/schedule',
      ),
    }));
    showToast('Study session added to schedule.');
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
    showToast('Preferences updated.');
  };

  const resetDemoData = () => {
    setState({
      isAuthenticated: true,
      profile: initialStudentProfile,
      materials: initialMaterials,
      flashcards: initialFlashcards,
      quizzes: initialQuizSets,
      schedule: initialSchedule,
      activities: initialActivities,
      settings: initialSettings,
    });
    showToast('Sample student data restored.');
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated: state.isAuthenticated,
        profile: state.profile,
        materials: state.materials,
        flashcards: state.flashcards,
        quizzes: state.quizzes,
        schedule: state.schedule,
        activities: state.activities,
        settings: state.settings,
        login,
        signup,
        logout,
        updateProfile,
        addMaterial,
        removeMaterial,
        clearMaterials,
        toggleFlashcardMastered,
        addFlashcard,
        recordQuizScore,
        toggleSessionComplete,
        addScheduleSession,
        updateSettings,
        resetDemoData,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
