import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  AchievementId,
  Exercise,
  ModuleExerciseSessionState,
  SessionAnswerRecord,
  SessionSummary,
  VerbModule
} from '../../../core/models';
import { ModuleId } from '../../../core/models/user-progress.model';
import { AchievementService } from '../../../core/services/achievement.service';
import { ContentService } from '../../../core/services/content.service';
import { ExerciseCorrectionService } from '../../../core/services/exercise-correction.service';
import { ExerciseSessionStorageService } from '../../../core/services/exercise-session-storage.service';
import { ProgressService } from '../../../core/services/progress.service';

@Component({
  selector: 'app-exercise-session',
  templateUrl: './exercise-session.component.html',
  styleUrls: ['./exercise-session.component.scss']
})
export class ExerciseSessionComponent implements OnInit {
  moduleId: ModuleId;
  module$: Observable<VerbModule | undefined>;
  moduleTitle = '';
  allExercises: Exercise[] = [];
  exercises: Exercise[] = [];
  currentIndex = 0;
  showFeedback = false;
  lastCorrect = false;
  lastXpGained = 0;
  finished = false;
  showReview = false;
  isRetrySession = false;
  showRestartConfirm = false;
  summary: SessionSummary | null = null;

  accumulatedAnswers: Record<string, SessionAnswerRecord> = {};
  moduleSessionXp = 0;
  sessionAchievements: AchievementId[] = [];
  leveledUp = false;
  newLevel = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private content: ContentService,
    private correction: ExerciseCorrectionService,
    public progress: ProgressService,
    private achievements: AchievementService,
    private sessionStorage: ExerciseSessionStorageService
  ) {}

  ngOnInit(): void {
    this.moduleId = this.resolveModuleId();
    this.newLevel = this.progress.level;

    this.module$ = this.content.getModules().pipe(
      map((modules: VerbModule[]) => modules.find(m => m.id === this.moduleId))
    );

    this.module$.subscribe(module => {
      if (module) {
        this.moduleTitle = module.title;
      }
    });

    this.content.getExercises(this.moduleId).subscribe(exercises => {
      this.allExercises = exercises;
      const saved = this.sessionStorage.load(this.moduleId);

      if (saved && Object.keys(saved.answers).length > 0) {
        this.restoreSession(saved, exercises);
      } else {
        this.startFullModuleSession();
      }

      this.progress.markModuleInProgress(this.moduleId);
    });
  }

  get currentExercise(): Exercise | null {
    return this.exercises[this.currentIndex] || null;
  }

  get allReviewAnswers(): SessionAnswerRecord[] {
    return this.allExercises
      .map(exercise => this.accumulatedAnswers[exercise.id])
      .filter((record): record is SessionAnswerRecord => !!record);
  }

  get wrongCount(): number {
    return this.allReviewAnswers.filter(a => !a.correct).length;
  }

  get progressPercent(): number {
    if (this.exercises.length === 0) {
      return 0;
    }
    if (this.finished) {
      return 100;
    }
    return Math.round((this.currentIndex / this.exercises.length) * 100);
  }

  get sessionLabel(): string {
    if (this.isRetrySession) {
      return 'Revisão de erros';
    }
    if (this.allReviewAnswers.length > 0 && !this.finished) {
      return 'Continuando sessão';
    }
    return 'Sessão de exercícios';
  }

  get summaryTitle(): string {
    if (!this.summary) {
      return 'Sessão concluída!';
    }
    if (this.summary.wrong === 0) {
      return 'Todos os exercícios corretos!';
    }
    if (this.summary.isRetrySession) {
      return 'Revisão concluída!';
    }
    return 'Sessão concluída!';
  }

  formatExerciseType(type: string): string {
    return type.replace(/_/g, ' ');
  }

  trackByExerciseId(_index: number, exercise: Exercise): string {
    return exercise.id;
  }

  trackByAnswerId(_index: number, record: SessionAnswerRecord): string {
    return record.exerciseId;
  }

  onAnswer(answer: unknown): void {
    const exercise = this.currentExercise;
    if (!exercise || this.showFeedback) {
      return;
    }

    const correct = this.correction.check(exercise, answer);
    const result = this.progress.recordExerciseAttempt(
      this.moduleId,
      exercise.id,
      correct,
      exercise.xpReward
    );

    this.accumulatedAnswers[exercise.id] = this.correction.buildAnswerRecord(
      exercise,
      answer,
      correct
    );

    this.lastCorrect = correct;
    this.lastXpGained = result.xpGained;
    this.showFeedback = true;
    this.moduleSessionXp += result.xpGained;

    if (result.leveledUp) {
      this.leveledUp = true;
      this.newLevel = result.newLevel;
    }

    result.newAchievements.forEach(id => {
      if (!this.sessionAchievements.includes(id)) {
        this.sessionAchievements.push(id);
      }
    });

    this.persistSession();
  }

  next(): void {
    if (!this.showFeedback) {
      return;
    }

    if (this.currentIndex >= this.exercises.length - 1) {
      this.finishSession();
      return;
    }

    this.currentIndex += 1;
    this.showFeedback = false;
    this.lastXpGained = 0;
    this.persistSession();
  }

  finishSession(): void {
    this.finished = true;
    this.showFeedback = false;
    this.buildSummary(this.isRetrySession);
    this.persistSession();
  }

  retryWrongAnswers(): void {
    const wrongIds = this.allExercises
      .filter(exercise => {
        const record = this.accumulatedAnswers[exercise.id];
        return record && !record.correct;
      })
      .map(exercise => exercise.id);

    if (wrongIds.length === 0) {
      return;
    }

    this.exercises = this.allExercises.filter(exercise => wrongIds.includes(exercise.id));
    this.startNewRound(true);
  }

  requestRestartModule(): void {
    this.showRestartConfirm = true;
  }

  confirmRestartModule(): void {
    this.showRestartConfirm = false;
    this.restartModule();
  }

  cancelRestartModule(): void {
    this.showRestartConfirm = false;
  }

  restartModule(): void {
    this.sessionStorage.clear(this.moduleId);
    this.startFullModuleSession();
  }

  toggleReview(): void {
    this.showReview = !this.showReview;
    this.persistSession();
  }

  getAccuracyPercent(summary: SessionSummary): number {
    if (summary.total === 0) {
      return 0;
    }
    return Math.round((summary.correct / summary.total) * 100);
  }

  getAchievementTitle(id: AchievementId): string {
    return this.achievements.getAchievement(id).title;
  }

  getAchievementIcon(id: AchievementId): string {
    return this.achievements.getAchievement(id).icon;
  }

  backToModule(): void {
    this.router.navigate(['/modulos', this.moduleId]);
  }

  backToDashboard(): void {
    this.router.navigate(['/']);
  }

  private restoreSession(saved: ModuleExerciseSessionState, exercises: Exercise[]): void {
    this.accumulatedAnswers = { ...saved.answers };
    this.moduleSessionXp = saved.moduleSessionXp;
    this.sessionAchievements = [...saved.sessionAchievements];
    this.leveledUp = saved.leveledUp;
    this.newLevel = saved.newLevel;
    this.isRetrySession = saved.isRetrySession;
    this.showReview = saved.showReview;

    if (saved.finished) {
      this.finished = true;
      this.buildSummary(saved.isRetrySession);
      return;
    }

    this.finished = false;
    this.exercises = saved.currentRoundExerciseIds
      .map(id => exercises.find(exercise => exercise.id === id))
      .filter((exercise): exercise is Exercise => !!exercise);
    this.currentIndex = saved.currentRoundIndex;
    this.showFeedback = false;
    this.lastXpGained = 0;
    this.advanceToNextUnanswered();
  }

  private startFullModuleSession(): void {
    this.accumulatedAnswers = {};
    this.moduleSessionXp = 0;
    this.sessionAchievements = [];
    this.leveledUp = false;
    this.newLevel = this.progress.level;
    this.finished = false;
    this.showReview = false;
    this.summary = null;
    this.currentIndex = 0;
    this.showFeedback = false;
    this.lastCorrect = false;
    this.lastXpGained = 0;
    this.isRetrySession = false;
    this.exercises = [...this.allExercises];
    this.persistSession();
  }

  private startNewRound(isRetry: boolean): void {
    this.finished = false;
    this.showReview = false;
    this.summary = null;
    this.currentIndex = 0;
    this.showFeedback = false;
    this.lastCorrect = false;
    this.lastXpGained = 0;
    this.isRetrySession = isRetry;
    this.persistSession();
  }

  private buildSummary(wasRetryRound: boolean): void {
    const correct = this.allReviewAnswers.filter(record => record.correct).length;

    this.summary = {
      moduleId: this.moduleId,
      moduleTitle: this.moduleTitle || this.moduleId,
      total: this.allExercises.length,
      correct,
      wrong: this.allExercises.length - correct,
      xpEarned: this.moduleSessionXp,
      leveledUp: this.leveledUp,
      newLevel: this.newLevel,
      newAchievements: [...this.sessionAchievements],
      isRetrySession: wasRetryRound
    };
  }

  private persistSession(): void {
    if (this.allExercises.length === 0) {
      return;
    }

    this.sessionStorage.save({
      moduleId: this.moduleId,
      answers: { ...this.accumulatedAnswers },
      moduleSessionXp: this.moduleSessionXp,
      sessionAchievements: [...this.sessionAchievements],
      leveledUp: this.leveledUp,
      newLevel: this.newLevel,
      currentRoundExerciseIds: this.exercises.map(exercise => exercise.id),
      currentRoundIndex: this.currentIndex,
      isRetrySession: this.isRetrySession,
      finished: this.finished,
      showReview: this.showReview
    });
  }

  private resolveModuleId(): ModuleId {
    let route: ActivatedRoute | null = this.route;
    while (route) {
      const id = route.snapshot.paramMap.get('moduleId');
      if (id) {
        return id as ModuleId;
      }
      route = route.parent;
    }
    return 'to-be';
  }

  private advanceToNextUnanswered(): void {
    while (
      this.currentIndex < this.exercises.length &&
      this.accumulatedAnswers[this.exercises[this.currentIndex].id]
    ) {
      this.currentIndex += 1;
    }

    if (this.currentIndex >= this.exercises.length && this.exercises.length > 0) {
      this.finishSession();
    }
  }
}
