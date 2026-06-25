export type AchievementId =
  | 'first_lesson'
  | 'exercises_100'
  | 'exercises_500'
  | 'exercises_1000'
  | 'verb_master';

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  first_lesson: {
    id: 'first_lesson',
    title: 'Primeira Lição',
    description: 'Concluiu sua primeira lição teórica.',
    icon: 'book-open'
  },
  exercises_100: {
    id: 'exercises_100',
    title: '100 Exercícios',
    description: 'Respondeu 100 exercícios.',
    icon: 'award'
  },
  exercises_500: {
    id: 'exercises_500',
    title: '500 Exercícios',
    description: 'Respondeu 500 exercícios.',
    icon: 'trophy'
  },
  exercises_1000: {
    id: 'exercises_1000',
    title: '1000 Exercícios',
    description: 'Respondeu 1000 exercícios.',
    icon: 'crown'
  },
  verb_master: {
    id: 'verb_master',
    title: 'Verb Master',
    description: 'Certificação Verb Master obtida.',
    icon: 'graduation-cap'
  }
};

export const XP_PER_CORRECT = 10;
export const XP_STREAK_BONUS = 5;
export const STREAK_BONUS_MIN = 3;

export interface ExerciseAttemptResult {
  correct: boolean;
  xpGained: number;
  leveledUp: boolean;
  newLevel: number;
  newAchievements: AchievementId[];
}

export interface SessionSummary {
  moduleId: string;
  moduleTitle: string;
  total: number;
  correct: number;
  wrong: number;
  xpEarned: number;
  leveledUp: boolean;
  newLevel: number;
  newAchievements: AchievementId[];
  isRetrySession: boolean;
}

export interface SessionAnswerRecord {
  exerciseId: string;
  prompt: string;
  type: string;
  userAnswer: string;
  correctAnswer: string;
  correct: boolean;
  explanation: string;
}

export interface ModuleExerciseSessionState {
  moduleId: string;
  answers: Record<string, SessionAnswerRecord>;
  moduleSessionXp: number;
  sessionAchievements: AchievementId[];
  leveledUp: boolean;
  newLevel: number;
  currentRoundExerciseIds: string[];
  currentRoundIndex: number;
  isRetrySession: boolean;
  finished: boolean;
  showReview: boolean;
}
