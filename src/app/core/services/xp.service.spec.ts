import { TestBed } from '@angular/core/testing';
import { XpService } from './xp.service';
import { XP_PER_CORRECT, XP_STREAK_BONUS, STREAK_BONUS_MIN } from '../models/gamification.model';

describe('XpService', () => {
  let service: XpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(XpService);
  });

  it('returns zero xp for incorrect answers', () => {
    expect(service.calculateExerciseXp(10, false, 5)).toBe(0);
  });

  it('returns base xp for correct answers without streak bonus', () => {
    expect(service.calculateExerciseXp(10, true, 1)).toBe(10);
    expect(service.calculateExerciseXp(XP_PER_CORRECT, true, STREAK_BONUS_MIN - 1)).toBe(XP_PER_CORRECT);
  });

  it('adds streak bonus when streak threshold is met', () => {
    expect(service.calculateExerciseXp(10, true, STREAK_BONUS_MIN)).toBe(10 + XP_STREAK_BONUS);
  });
});
