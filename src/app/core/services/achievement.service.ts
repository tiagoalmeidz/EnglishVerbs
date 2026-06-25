import { Injectable } from '@angular/core';
import { AchievementId, ACHIEVEMENTS } from '../models/gamification.model';
import { UserProgress } from '../models';

@Injectable({ providedIn: 'root' })
export class AchievementService {
  checkAfterLessonComplete(progress: UserProgress): AchievementId[] {
    const unlocked: AchievementId[] = [];
    const totalLessons = this.countCompletedLessons(progress);

    if (totalLessons >= 1) {
      unlocked.push(...this.unlock(progress, 'first_lesson'));
    }

    return unlocked;
  }

  checkAfterExerciseAttempt(progress: UserProgress): AchievementId[] {
    const total = progress.exerciseHistory.length;
    const unlocked: AchievementId[] = [];

    if (total >= 100) {
      unlocked.push(...this.unlock(progress, 'exercises_100'));
    }
    if (total >= 500) {
      unlocked.push(...this.unlock(progress, 'exercises_500'));
    }
    if (total >= 1000) {
      unlocked.push(...this.unlock(progress, 'exercises_1000'));
    }

    return unlocked;
  }

  checkVerbMasterCertification(progress: UserProgress): AchievementId[] {
    if (!progress.verbMasterCertified) {
      return [];
    }
    return this.unlock(progress, 'verb_master');
  }

  getAchievement(id: AchievementId) {
    return ACHIEVEMENTS[id];
  }

  private unlock(progress: UserProgress, id: AchievementId): AchievementId[] {
    if (progress.achievements.includes(id)) {
      return [];
    }
    return [id];
  }

  private countCompletedLessons(progress: UserProgress): number {
    return Object.values(progress.modules).reduce(
      (sum, module) => sum + module.lessonsCompleted.length,
      0
    );
  }
}
