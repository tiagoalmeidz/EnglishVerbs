import { ModuleId } from './user-progress.model';

import { SessionAnswerRecord } from './gamification.model';

export interface ReviewItem {
  exerciseId: string;
  moduleId: ModuleId;
  dueDate: string;
  consecutiveCorrect: number;
  addedAt: string;
}

export interface ReviewQueueState {
  items: ReviewItem[];
}

export const REVIEW_INTERVALS = {
  afterError: 1,
  firstCorrect: 3,
  secondCorrect: 7
} as const;

export const VERB_MASTER_QUESTION_COUNT = 40;
export const VERB_MASTER_PASS_PERCENT = 85;

export interface VerbMasterExerciseRef {
  moduleId: string;
  exerciseId: string;
}

export interface VerbMasterSessionState {
  exercises: VerbMasterExerciseRef[];
  answers: Record<string, SessionAnswerRecord>;
  currentIndex: number;
  sessionCorrect: number;
  sessionXp: number;
  finished: boolean;
  certified: boolean;
}
