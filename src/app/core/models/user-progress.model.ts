import { AchievementId } from './gamification.model';

export type ModuleId =
  | 'to-be'
  | 'simple-present'
  | 'present-progressive'
  | 'simple-past'
  | 'past-progressive'
  | 'present-perfect'
  | 'future-will'
  | 'future-going-to'
  | 'modal-verbs'
  | 'in-on-at';

export type ModuleStatus = 'not_started' | 'in_progress' | 'completed';

export interface ModuleProgress {
  status: ModuleStatus;
  lessonsCompleted: string[];
  correctCount: number;
  totalAttempts: number;
}

export interface StreakInfo {
  current: number;
  lastStudyDate: string | null;
}

export interface ExerciseAttempt {
  exerciseId: string;
  moduleId: ModuleId;
  correct: boolean;
  timestamp: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: StreakInfo;
  modules: Record<ModuleId, ModuleProgress>;
  exerciseHistory: ExerciseAttempt[];
  achievements: AchievementId[];
  verbMasterCertified: boolean;
}

export const MODULE_IDS: ModuleId[] = [
  'to-be',
  'simple-present',
  'present-progressive',
  'simple-past',
  'past-progressive',
  'present-perfect',
  'future-will',
  'future-going-to',
  'modal-verbs',
  'in-on-at'
];

export function normalizeUserProgress(progress: UserProgress): UserProgress {
  MODULE_IDS.forEach(id => {
    if (!progress.modules[id]) {
      progress.modules[id] = createDefaultModuleProgress();
    }
  });
  return progress;
}

export function createDefaultModuleProgress(): ModuleProgress {
  return {
    status: 'not_started',
    lessonsCompleted: [],
    correctCount: 0,
    totalAttempts: 0
  };
}

export function createDefaultUserProgress(): UserProgress {
  const modules = {} as Record<ModuleId, ModuleProgress>;
  MODULE_IDS.forEach(id => {
    modules[id] = createDefaultModuleProgress();
  });

  return {
    xp: 0,
    level: 1,
    streak: { current: 0, lastStudyDate: null },
    modules,
    exerciseHistory: [],
    achievements: [],
    verbMasterCertified: false
  };
}

export function calculateLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function xpForNextLevel(level: number): number {
  return level * level * 100;
}

export function xpProgressInLevel(xp: number, level: number): number {
  const currentLevelXp = (level - 1) * (level - 1) * 100;
  const nextLevelXp = level * level * 100;
  const range = nextLevelXp - currentLevelXp;
  if (range <= 0) {
    return 100;
  }
  return Math.min(100, Math.round(((xp - currentLevelXp) / range) * 100));
}
