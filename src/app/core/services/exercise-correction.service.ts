import { Injectable } from '@angular/core';
import {
  ErrorIdentificationExercise,
  Exercise,
  MultipleChoiceExercise,
  TranslationExercise,
  WordOrderExercise
} from '../models';

@Injectable({ providedIn: 'root' })
export class ExerciseCorrectionService {
  check(exercise: Exercise, answer: unknown): boolean {
    switch (exercise.type) {
      case 'multiple_choice':
        return this.checkMultipleChoice(exercise, answer as number);
      case 'translation':
        return this.checkTranslation(exercise, answer as string);
      case 'word_order':
        return this.checkWordOrder(exercise, answer as string[]);
      case 'error_identification':
        return this.checkErrorIdentification(exercise, answer as string);
      default:
        return false;
    }
  }

  checkMultipleChoice(exercise: MultipleChoiceExercise, selectedIndex: number): boolean {
    return selectedIndex === exercise.correctIndex;
  }

  checkTranslation(exercise: TranslationExercise, answer: string): boolean {
    const normalized = this.normalizeText(answer);
    return exercise.acceptedAnswers.some(
      accepted => this.normalizeText(accepted) === normalized
    );
  }

  checkWordOrder(exercise: WordOrderExercise, order: string[]): boolean {
    if (!order || order.length !== exercise.correctOrder.length) {
      return false;
    }
    return order.every((word, index) => word === exercise.correctOrder[index]);
  }

  checkErrorIdentification(exercise: ErrorIdentificationExercise, answer: string): boolean {
    return this.normalizeText(answer) === this.normalizeText(exercise.correctSentence);
  }

  formatUserAnswer(exercise: Exercise, answer: unknown): string {
    switch (exercise.type) {
      case 'multiple_choice':
        return exercise.options[answer as number] || '—';
      case 'translation':
        return String(answer || '').trim();
      case 'word_order':
        return (answer as string[]).join(' ');
      case 'error_identification':
        return String(answer || '').trim();
      default:
        return '—';
    }
  }

  formatCorrectAnswer(exercise: Exercise): string {
    switch (exercise.type) {
      case 'multiple_choice':
        return exercise.options[exercise.correctIndex];
      case 'translation':
        return exercise.acceptedAnswers[0];
      case 'word_order':
        return exercise.correctOrder.join(' ');
      case 'error_identification':
        return exercise.correctSentence;
      default:
        return '—';
    }
  }

  buildAnswerRecord(exercise: Exercise, answer: unknown, correct: boolean) {
    return {
      exerciseId: exercise.id,
      prompt: exercise.prompt,
      type: exercise.type,
      userAnswer: this.formatUserAnswer(exercise, answer),
      correctAnswer: this.formatCorrectAnswer(exercise),
      correct,
      explanation: exercise.explanation
    };
  }

  private normalizeText(value: string): string {
    return value
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '');
  }
}
