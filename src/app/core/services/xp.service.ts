import { Injectable } from '@angular/core';
import { XP_PER_CORRECT, XP_STREAK_BONUS, STREAK_BONUS_MIN } from '../models/gamification.model';

@Injectable({ providedIn: 'root' })
export class XpService {
  calculateExerciseXp(baseReward: number, correct: boolean, streak: number): number {
    if (!correct) {
      return 0;
    }

    let xp = baseReward || XP_PER_CORRECT;
    if (streak >= STREAK_BONUS_MIN) {
      xp += XP_STREAK_BONUS;
    }
    return xp;
  }
}
