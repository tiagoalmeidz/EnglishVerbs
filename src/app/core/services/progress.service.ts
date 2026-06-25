import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ProgressRepository } from '../repositories/progress.repository';
import { AchievementService } from './achievement.service';
import { AchievementNotificationService } from './achievement-notification.service';
import { ReviewService } from './review.service';
import { XpService } from './xp.service';
import {
  AchievementId,
  ExerciseAttemptResult,
  calculateLevel,
  createDefaultUserProgress,
  MODULE_IDS,
  ModuleId,
  ModuleProgress,
  UserProgress,
  xpForNextLevel,
  xpProgressInLevel
} from '../models';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly progressSubject: BehaviorSubject<UserProgress>;
  readonly progress$: Observable<UserProgress>;

  constructor(
    private repository: ProgressRepository,
    private xpService: XpService,
    private achievementService: AchievementService,
    private achievementNotifications: AchievementNotificationService,
    private reviewService: ReviewService
  ) {
    this.progressSubject = new BehaviorSubject<UserProgress>(this.repository.load());
    this.progress$ = this.progressSubject.asObservable();
  }

  get snapshot(): UserProgress {
    return this.progressSubject.value;
  }

  get xp(): number {
    return this.snapshot.xp;
  }

  get level(): number {
    return this.snapshot.level;
  }

  get streak(): number {
    return this.snapshot.streak.current;
  }

  get levelProgress(): number {
    return xpProgressInLevel(this.snapshot.xp, this.snapshot.level);
  }

  get xpToNextLevel(): number {
    return xpForNextLevel(this.snapshot.level);
  }

  get overallCompletion(): number {
    const modules = this.snapshot.modules;
    let completed = 0;
    MODULE_IDS.forEach(id => {
      if (modules[id].status === 'completed') {
        completed++;
      }
    });
    return Math.round((completed / MODULE_IDS.length) * 100);
  }

  getModuleStatus(moduleId: ModuleId) {
    return this.snapshot.modules[moduleId].status;
  }

  isLessonCompleted(moduleId: ModuleId, lessonId: string): boolean {
    return this.snapshot.modules[moduleId].lessonsCompleted.includes(lessonId);
  }

  getLessonsCompletedCount(moduleId: ModuleId): number {
    return this.snapshot.modules[moduleId].lessonsCompleted.length;
  }

  getModuleLessonProgress(moduleId: ModuleId, totalLessons: number): number {
    if (totalLessons <= 0) {
      return 0;
    }
    return Math.round((this.getLessonsCompletedCount(moduleId) / totalLessons) * 100);
  }

  markModuleInProgress(moduleId: ModuleId): void {
    const moduleProgress = this.snapshot.modules[moduleId];
    if (moduleProgress.status !== 'not_started') {
      return;
    }

    const progress = this.cloneProgress();
    progress.modules[moduleId] = {
      ...progress.modules[moduleId],
      status: 'in_progress'
    };
    this.persist(progress);
  }

  completeLesson(moduleId: ModuleId, lessonId: string, totalLessons: number): { completed: boolean; newAchievements: AchievementId[] } {
    if (this.isLessonCompleted(moduleId, lessonId)) {
      return { completed: false, newAchievements: [] };
    }

    const progress = this.cloneProgress();
    const moduleProgress = { ...progress.modules[moduleId] };
    moduleProgress.lessonsCompleted = [...moduleProgress.lessonsCompleted, lessonId];

    if (moduleProgress.status === 'not_started') {
      moduleProgress.status = 'in_progress';
    }

    if (moduleProgress.lessonsCompleted.length >= totalLessons) {
      moduleProgress.status = 'completed';
    }

    progress.modules[moduleId] = moduleProgress;
    this.applyStudyDay(progress);

    const newAchievements = this.applyAchievements(
      progress,
      this.achievementService.checkAfterLessonComplete(progress)
    );

    this.persist(progress);
    this.achievementNotifications.enqueue(newAchievements);
    return { completed: true, newAchievements };
  }

  recordExerciseAttempt(
    moduleId: ModuleId,
    exerciseId: string,
    correct: boolean,
    xpReward: number
  ): ExerciseAttemptResult {
    const progress = this.cloneProgress();
    const previousLevel = progress.level;
    const moduleProgress = { ...progress.modules[moduleId] };

    moduleProgress.totalAttempts += 1;
    if (correct) {
      moduleProgress.correctCount += 1;
    }

    if (moduleProgress.status === 'not_started') {
      moduleProgress.status = 'in_progress';
    }

    progress.modules[moduleId] = moduleProgress;
    progress.exerciseHistory = [
      ...progress.exerciseHistory,
      {
        exerciseId,
        moduleId,
        correct,
        timestamp: new Date().toISOString()
      }
    ];

    if (!correct) {
      this.reviewService.enqueueWrong(exerciseId, moduleId);
    }

    this.applyStudyDay(progress);

    let xpGained = 0;
    if (correct) {
      xpGained = this.xpService.calculateExerciseXp(
        xpReward,
        true,
        progress.streak.current
      );
      progress.xp += xpGained;
      progress.level = calculateLevel(progress.xp);
    }

    const newAchievements = this.applyAchievements(
      progress,
      this.achievementService.checkAfterExerciseAttempt(progress)
    );

    this.persist(progress);
    this.achievementNotifications.enqueue(newAchievements);

    return {
      correct,
      xpGained,
      leveledUp: progress.level > previousLevel,
      newLevel: progress.level,
      newAchievements
    };
  }

  getTotalExerciseAttempts(): number {
    return this.snapshot.exerciseHistory.length;
  }

  getModuleAccuracy(moduleId: ModuleId): number {
    const mp = this.snapshot.modules[moduleId];
    if (mp.totalAttempts === 0) {
      return 0;
    }
    return Math.round((mp.correctCount / mp.totalAttempts) * 100);
  }

  getOverallAccuracy(): number {
    let correct = 0;
    let total = 0;
    MODULE_IDS.forEach(id => {
      correct += this.snapshot.modules[id].correctCount;
      total += this.snapshot.modules[id].totalAttempts;
    });
    if (total === 0) {
      return 0;
    }
    return Math.round((correct / total) * 100);
  }

  hasAchievement(id: AchievementId): boolean {
    return this.snapshot.achievements.includes(id);
  }

  addXp(amount: number): { leveledUp: boolean; newLevel: number } {
    const progress = this.cloneProgress();
    const previousLevel = progress.level;
    progress.xp += amount;
    progress.level = calculateLevel(progress.xp);
    this.persist(progress);
    return {
      leveledUp: progress.level > previousLevel,
      newLevel: progress.level
    };
  }

  recordStudyDay(): void {
    const progress = this.cloneProgress();
    this.applyStudyDay(progress);
    this.persist(progress);
  }

  reset(): void {
    this.persist(createDefaultUserProgress());
  }

  certifyVerbMaster(): { certified: boolean; newAchievements: AchievementId[] } {
    const progress = this.cloneProgress();
    if (progress.verbMasterCertified) {
      return { certified: false, newAchievements: [] };
    }

    progress.verbMasterCertified = true;
    const newAchievements = this.applyAchievements(
      progress,
      this.achievementService.checkVerbMasterCertification(progress)
    );
    this.persist(progress);
    this.achievementNotifications.enqueue(newAchievements);
    return { certified: true, newAchievements };
  }

  isVerbMasterCertified(): boolean {
    return this.snapshot.verbMasterCertified;
  }

  private cloneProgress(): UserProgress {
    const current = this.snapshot;
    const modules = {} as Record<ModuleId, ModuleProgress>;

    MODULE_IDS.forEach(id => {
      modules[id] = {
        ...current.modules[id],
        lessonsCompleted: [...current.modules[id].lessonsCompleted]
      };
    });

    return {
      ...current,
      streak: { ...current.streak },
      modules,
      exerciseHistory: [...current.exerciseHistory],
      achievements: [...current.achievements]
    };
  }

  private applyStudyDay(progress: UserProgress): void {
    const today = new Date().toISOString().split('T')[0];
    const streak = { ...progress.streak };

    if (streak.lastStudyDate === today) {
      progress.streak = streak;
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (streak.lastStudyDate === yesterdayStr) {
      streak.current += 1;
    } else {
      streak.current = 1;
    }

    streak.lastStudyDate = today;
    progress.streak = streak;
  }

  private applyAchievements(progress: UserProgress, ids: AchievementId[]): AchievementId[] {
    const unlocked: AchievementId[] = [];
    ids.forEach(id => {
      if (!progress.achievements.includes(id)) {
        progress.achievements = [...progress.achievements, id];
        unlocked.push(id);
      }
    });
    return unlocked;
  }

  private persist(progress: UserProgress): void {
    this.repository.save(progress);
    this.progressSubject.next(progress);
  }
}
