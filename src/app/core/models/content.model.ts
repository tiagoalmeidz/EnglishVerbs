import { ModuleId } from './user-progress.model';

export interface LessonExample {
  en: string;
  pt: string;
}

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  title: string;
  order: number;
  explanation: string;
  structure: string;
  examples: LessonExample[];
  commonMistakes: string[];
}

export interface VerbModule {
  id: ModuleId;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
  order: number;
  lessonCount: number;
  exerciseCount: number;
}

export interface ModulesManifest {
  modules: VerbModule[];
}

export interface LessonsManifest {
  lessons: Lesson[];
}

export type ExerciseType =
  | 'multiple_choice'
  | 'translation'
  | 'word_order'
  | 'error_identification';

export type ExerciseDifficulty = 'easy' | 'medium' | 'hard';
export type TranslationDirection = 'pt_to_en' | 'en_to_pt';

export interface BaseExercise {
  id: string;
  moduleId: ModuleId;
  lessonId?: string;
  type: ExerciseType;
  difficulty: ExerciseDifficulty;
  prompt: string;
  explanation: string;
  xpReward: number;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  options: string[];
  correctIndex: number;
}

export interface TranslationExercise extends BaseExercise {
  type: 'translation';
  direction: TranslationDirection;
  sourceText: string;
  acceptedAnswers: string[];
}

export interface WordOrderExercise extends BaseExercise {
  type: 'word_order';
  words: string[];
  correctOrder: string[];
}

export interface ErrorIdentificationExercise extends BaseExercise {
  type: 'error_identification';
  incorrectSentence: string;
  correctSentence: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | TranslationExercise
  | WordOrderExercise
  | ErrorIdentificationExercise;

export interface ExercisesManifest {
  exercises: Exercise[];
}

export interface ModuleWithStatus extends VerbModule {
  status: import('./user-progress.model').ModuleStatus;
}

export interface ContentStats {
  totalLessons: number;
  totalExercises: number;
  modules: number;
}
