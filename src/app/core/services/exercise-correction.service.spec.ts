import { TestBed } from '@angular/core/testing';
import { ExerciseCorrectionService } from './exercise-correction.service';

describe('ExerciseCorrectionService', () => {
  let service: ExerciseCorrectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExerciseCorrectionService);
  });

  it('validates multiple choice answers', () => {
    const exercise = {
      id: 'ex-1',
      moduleId: 'to-be',
      type: 'multiple_choice' as const,
      difficulty: 'easy' as const,
      prompt: 'Test',
      options: ['is', 'are', 'am', 'be'],
      correctIndex: 0,
      explanation: 'Test',
      xpReward: 10
    };

    expect(service.check(exercise, 0)).toBe(true);
    expect(service.check(exercise, 1)).toBe(false);
  });

  it('validates translation answers with normalization', () => {
    const exercise = {
      id: 'ex-2',
      moduleId: 'to-be',
      type: 'translation' as const,
      difficulty: 'easy' as const,
      prompt: 'Translate',
      direction: 'pt_to_en' as const,
      sourceText: 'Eu sou estudante.',
      acceptedAnswers: ['I am a student.'],
      explanation: 'Test',
      xpReward: 10
    };

    expect(service.check(exercise, 'I am a student.')).toBe(true);
    expect(service.check(exercise, '  i am a student.  ')).toBe(true);
    expect(service.check(exercise, 'I am student')).toBe(false);
  });

  it('accepts Portuguese answers without accents', () => {
    const exercise = {
      id: 'ex-3',
      moduleId: 'to-be',
      type: 'translation' as const,
      difficulty: 'easy' as const,
      prompt: 'Translate',
      direction: 'en_to_pt' as const,
      sourceText: 'They are not in the standup.',
      acceptedAnswers: ['Eles não estão no standup.', 'Eles não estão na daily.'],
      explanation: 'Test',
      xpReward: 10
    };

    expect(service.check(exercise, 'Eles não estão no standup.')).toBe(true);
    expect(service.check(exercise, 'Eles nao estao no standup.')).toBe(true);
    expect(service.check(exercise, 'Eles não estão na daily.')).toBe(true);
    expect(service.check(exercise, 'Eles nao estao na daily.')).toBe(true);
    expect(service.check(exercise, 'Eles estao no standup.')).toBe(false);
  });

  it('accepts error identification answers without accents', () => {
    const exercise = {
      id: 'ex-4',
      moduleId: 'to-be',
      type: 'error_identification' as const,
      difficulty: 'easy' as const,
      prompt: 'Fix',
      incorrectSentence: 'Eles está no standup.',
      correctSentence: 'Eles estão no standup.',
      explanation: 'Test',
      xpReward: 10
    };

    expect(service.check(exercise, 'Eles estão no standup.')).toBe(true);
    expect(service.check(exercise, 'Eles estao no standup.')).toBe(true);
  });
});
