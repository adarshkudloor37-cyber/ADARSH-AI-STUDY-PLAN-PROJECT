export interface ScoreableSubject {
  subject: string;
  mastery: number;
  hoursLogged: number;
  quizzesCompleted: number;
}

export interface StudySessionLike {
  durationHours: number;
  completed: boolean;
}

export interface FlashcardLike {
  mastered: boolean;
}

export function calculateAverageMastery(subjects: ScoreableSubject[]): number {
  if (subjects.length === 0) return 0;
  const total = subjects.reduce((sum, item) => sum + item.mastery, 0);
  return Math.round(total / subjects.length);
}

export function calculateTotalStudyHours(subjects: ScoreableSubject[]): number {
  const total = subjects.reduce((sum, item) => sum + item.hoursLogged, 0);
  return Math.round(total * 10) / 10;
}

export function calculateCompletedQuizzes(subjects: ScoreableSubject[]): number {
  return subjects.reduce((sum, item) => sum + item.quizzesCompleted, 0);
}

export function calculateScheduleCompletion(sessions: StudySessionLike[]): {
  completedCount: number;
  totalCount: number;
  percentage: number;
  completedHours: number;
  plannedHours: number;
} {
  if (sessions.length === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0, completedHours: 0, plannedHours: 0 };
  }
  const completedCount = sessions.filter((s) => s.completed).length;
  const completedHours = Math.round(
    sessions.filter((s) => s.completed).reduce((sum, s) => sum + s.durationHours, 0) * 10,
  ) / 10;
  const plannedHours = Math.round(
    sessions.reduce((sum, s) => sum + s.durationHours, 0) * 10,
  ) / 10;
  return {
    completedCount,
    totalCount: sessions.length,
    percentage: Math.round((completedCount / sessions.length) * 100),
    completedHours,
    plannedHours,
  };
}

export function calculateFlashcardMastery(cards: FlashcardLike[]): {
  mastered: number;
  total: number;
  percentage: number;
} {
  if (cards.length === 0) return { mastered: 0, total: 0, percentage: 0 };
  const mastered = cards.filter((c) => c.mastered).length;
  return {
    mastered,
    total: cards.length,
    percentage: Math.round((mastered / cards.length) * 100),
  };
}

export function identifyWeakSubjects<T extends ScoreableSubject>(
  subjects: T[],
  threshold = 75,
): T[] {
  return [...subjects]
    .filter((item) => item.mastery < threshold)
    .sort((a, b) => a.mastery - b.mastery);
}

export function scoreQuizAttempt(
  answers: Record<string, number>,
  questions: { id: string; correctIndex: number }[],
): { correct: number; total: number; percentage: number } {
  if (questions.length === 0) return { correct: 0, total: 0, percentage: 0 };
  const correct = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  return {
    correct,
    total: questions.length,
    percentage: Math.round((correct / questions.length) * 100),
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
