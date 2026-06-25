import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Exercise } from '../../../core/models';
import { SessionAnswerRecord } from '../../../core/models/gamification.model';
import { VERB_MASTER_PASS_PERCENT, VerbMasterSessionState } from '../../../core/models/review.model';
import { ModuleId } from '../../../core/models/user-progress.model';
import { ExerciseCorrectionService } from '../../../core/services/exercise-correction.service';
import { ProgressService } from '../../../core/services/progress.service';
import { VerbMasterSessionStorageService } from '../../../core/services/verb-master-session-storage.service';
import { VerbMasterService } from '../../../core/services/verb-master.service';

@Component({
  selector: 'app-verb-master-session',
  templateUrl: './verb-master-session.component.html',
  styleUrls: ['./verb-master-session.component.scss']
})
export class VerbMasterSessionComponent implements OnInit, OnDestroy {
  exercises: Exercise[] = [];
  currentIndex = 0;
  showFeedback = false;
  lastCorrect = false;
  lastXpGained = 0;
  finished = false;
  sessionCorrect = 0;
  sessionXp = 0;
  certified = false;
  loading = true;
  accumulatedAnswers: Record<string, SessionAnswerRecord> = {};
  readonly passPercent = VERB_MASTER_PASS_PERCENT;

  constructor(
    private router: Router,
    private verbMaster: VerbMasterService,
    private sessionStorage: VerbMasterSessionStorageService,
    private correction: ExerciseCorrectionService,
    public progress: ProgressService
  ) {}

  ngOnInit(): void {
    if (!this.verbMaster.isEligible(this.progress.snapshot)) {
      this.router.navigate(['/verb-master']);
      return;
    }

    if (this.progress.isVerbMasterCertified()) {
      this.router.navigate(['/verb-master']);
      return;
    }

    const saved = this.sessionStorage.load();
    if (saved && saved.exercises.length > 0) {
      this.restoreSession(saved);
      return;
    }

    this.startNewSession();
  }

  ngOnDestroy(): void {
    if (!this.loading) {
      this.persistSession();
    }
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

  get accuracyPercent(): number {
    if (this.exercises.length === 0) {
      return 0;
    }
    return Math.round((this.sessionCorrect / this.exercises.length) * 100);
  }

  get sessionLabel(): string {
    if (Object.keys(this.accumulatedAnswers).length > 0 && !this.finished) {
      return 'Continuando desafio';
    }
    return 'Desafio Verb Master';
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
      exercise.moduleId as ModuleId,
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
    this.sessionXp += result.xpGained;

    if (correct) {
      this.sessionCorrect += 1;
    }

    this.persistSession();
  }

  next(): void {
    if (!this.showFeedback) {
      return;
    }

    if (this.currentIndex >= this.exercises.length - 1) {
      this.finish();
      return;
    }

    this.currentIndex += 1;
    this.showFeedback = false;
    this.lastXpGained = 0;
    this.persistSession();
  }

  finish(): void {
    this.finished = true;
    this.showFeedback = false;

    if (this.verbMaster.passedCertification(this.sessionCorrect, this.exercises.length)) {
      const result = this.progress.certifyVerbMaster();
      this.certified = result.certified;
    }

    this.persistSession();
  }

  backToVerbMaster(): void {
    this.router.navigate(['/verb-master']);
  }

  private startNewSession(): void {
    this.verbMaster.buildSession().subscribe(exercises => {
      this.exercises = exercises;
      this.currentIndex = 0;
      this.showFeedback = false;
      this.finished = false;
      this.sessionCorrect = 0;
      this.sessionXp = 0;
      this.certified = false;
      this.accumulatedAnswers = {};
      this.loading = false;
      this.persistSession();
    });
  }

  private restoreSession(saved: VerbMasterSessionState): void {
    this.verbMaster.resolveExercises(saved.exercises).subscribe(exercises => {
      this.exercises = exercises;
      this.accumulatedAnswers = { ...saved.answers };
      this.currentIndex = saved.currentIndex;
      this.sessionCorrect = saved.sessionCorrect;
      this.sessionXp = saved.sessionXp;
      this.finished = saved.finished;
      this.certified = saved.certified;
      this.showFeedback = false;
      this.loading = false;

      if (this.finished) {
        return;
      }

      this.advanceToNextUnanswered();
    });
  }

  private persistSession(): void {
    if (this.exercises.length === 0) {
      return;
    }

    this.sessionStorage.save({
      exercises: this.verbMaster.toExerciseRefs(this.exercises),
      answers: { ...this.accumulatedAnswers },
      currentIndex: this.currentIndex,
      sessionCorrect: this.sessionCorrect,
      sessionXp: this.sessionXp,
      finished: this.finished,
      certified: this.certified
    });
  }

  private advanceToNextUnanswered(): void {
    while (
      this.currentIndex < this.exercises.length &&
      this.accumulatedAnswers[this.exercises[this.currentIndex].id]
    ) {
      this.currentIndex += 1;
    }

    if (this.currentIndex >= this.exercises.length && this.exercises.length > 0) {
      this.finish();
    } else {
      this.persistSession();
    }
  }
}
