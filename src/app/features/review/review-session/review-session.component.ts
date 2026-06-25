import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { Exercise } from '../../../core/models';
import { AchievementId } from '../../../core/models/gamification.model';
import { AchievementService } from '../../../core/services/achievement.service';
import { ContentService } from '../../../core/services/content.service';
import { ExerciseCorrectionService } from '../../../core/services/exercise-correction.service';
import { ProgressService } from '../../../core/services/progress.service';
import { ReviewService } from '../../../core/services/review.service';

@Component({
  selector: 'app-review-session',
  templateUrl: './review-session.component.html',
  styleUrls: ['./review-session.component.scss']
})
export class ReviewSessionComponent implements OnInit {
  exercises: Exercise[] = [];
  currentIndex = 0;
  showFeedback = false;
  lastCorrect = false;
  lastXpGained = 0;
  finished = false;
  sessionCorrect = 0;
  sessionXp = 0;
  sessionAchievements: AchievementId[] = [];
  loading = true;

  constructor(
    private router: Router,
    private review: ReviewService,
    private content: ContentService,
    private correction: ExerciseCorrectionService,
    public progress: ProgressService,
    private achievements: AchievementService
  ) {}

  ngOnInit(): void {
    const dueItems = this.review.getDueToday();
    if (dueItems.length === 0) {
      this.loading = false;
      return;
    }

    forkJoin(
      dueItems.map(item =>
        this.content.getExercise(item.moduleId, item.exerciseId).pipe(
          map(exercise => exercise as Exercise)
        )
      )
    ).subscribe(exercises => {
      this.exercises = exercises.filter(Boolean);
      this.loading = false;
    });
  }

  get currentExercise(): Exercise | null {
    return this.exercises[this.currentIndex] || null;
  }

  get progressPercent(): number {
    if (this.exercises.length === 0 || this.finished) {
      return this.finished ? 100 : 0;
    }
    return Math.round((this.currentIndex / this.exercises.length) * 100);
  }

  trackByExerciseId(_index: number, exercise: Exercise): string {
    return exercise.id;
  }

  formatExerciseType(type: string): string {
    return type.replace(/_/g, ' ');
  }

  onAnswer(answer: unknown): void {
    const exercise = this.currentExercise;
    if (!exercise || this.showFeedback) {
      return;
    }

    const correct = this.correction.check(exercise, answer);
    const result = this.progress.recordExerciseAttempt(
      exercise.moduleId,
      exercise.id,
      correct,
      exercise.xpReward
    );

    this.review.recordReviewResult(exercise.id, correct);
    this.lastCorrect = correct;
    this.lastXpGained = result.xpGained;
    this.showFeedback = true;
    this.sessionXp += result.xpGained;

    if (correct) {
      this.sessionCorrect += 1;
    }

    result.newAchievements.forEach(id => {
      if (!this.sessionAchievements.includes(id)) {
        this.sessionAchievements.push(id);
      }
    });
  }

  next(): void {
    if (!this.showFeedback) {
      return;
    }

    if (this.currentIndex >= this.exercises.length - 1) {
      this.finished = true;
      this.showFeedback = false;
      return;
    }

    this.currentIndex += 1;
    this.showFeedback = false;
    this.lastXpGained = 0;
  }

  backToReview(): void {
    this.router.navigate(['/revisao']);
  }

  getAchievementTitle(id: AchievementId): string {
    return this.achievements.getAchievement(id).title;
  }

  getAchievementIcon(id: AchievementId): string {
    return this.achievements.getAchievement(id).icon;
  }
}
