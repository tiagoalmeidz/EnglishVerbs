import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Lesson, VerbModule } from '../../../core/models';
import { ModuleId, UserProgress } from '../../../core/models/user-progress.model';
import { ContentService } from '../../../core/services/content.service';
import { ExerciseSessionStorageService } from '../../../core/services/exercise-session-storage.service';
import { ProgressService } from '../../../core/services/progress.service';

interface LessonListItem extends Lesson {
  completed: boolean;
}

interface ExerciseActionState {
  total: number;
  completedAll: boolean;
  hasActiveSession: boolean;
}

@Component({
  selector: 'app-module-lessons',
  templateUrl: './module-lessons.component.html',
  styleUrls: ['./module-lessons.component.scss']
})
export class ModuleLessonsComponent implements OnInit {
  module$: Observable<VerbModule | undefined>;
  lessons$: Observable<LessonListItem[]>;
  exerciseAction$: Observable<ExerciseActionState>;
  moduleId: ModuleId;
  showRestartConfirm = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private content: ContentService,
    public progress: ProgressService,
    private sessionStorage: ExerciseSessionStorageService
  ) {}

  ngOnInit(): void {
    this.moduleId = this.route.snapshot.paramMap.get('moduleId') as ModuleId;

    this.module$ = this.content.getModules().pipe(
      map((modules: VerbModule[]) => modules.find(m => m.id === this.moduleId))
    );

    this.lessons$ = combineLatest(
      this.content.getLessons(this.moduleId),
      this.progress.progress$
    ).pipe(
      map(([lessons, userProgress]: [Lesson[], UserProgress]) =>
        lessons.map((lesson: Lesson) => ({
          ...lesson,
          completed: userProgress.modules[this.moduleId].lessonsCompleted.includes(lesson.id)
        }))
      )
    );

    this.exerciseAction$ = this.content.getExercises(this.moduleId).pipe(
      map(exercises => ({
        total: exercises.length,
        completedAll: this.sessionStorage.hasCompletedAllExercises(this.moduleId, exercises.length),
        hasActiveSession: this.sessionStorage.hasActiveSession(this.moduleId)
      }))
    );

    this.progress.markModuleInProgress(this.moduleId);
  }

  lessonProgressPercent(totalLessons: number): number {
    return this.progress.getModuleLessonProgress(this.moduleId, totalLessons);
  }

  openLesson(lessonId: string): void {
    this.router.navigate(['/modulos', this.moduleId, 'licoes', lessonId]);
  }

  startOrContinue(lessons: LessonListItem[]): void {
    const next = lessons.find(l => !l.completed) || lessons[0];
    if (next) {
      this.openLesson(next.id);
    }
  }

  getExerciseButtonLabel(action: ExerciseActionState): string {
    if (action.completedAll) {
      return 'Refazer exercícios';
    }
    if (action.hasActiveSession) {
      return 'Continuar exercícios';
    }
    return 'Praticar exercícios';
  }

  onPracticeExercisesClick(action: ExerciseActionState): void {
    if (action.completedAll) {
      this.showRestartConfirm = true;
      return;
    }

    this.router.navigate(['/modulos', this.moduleId, 'exercicios']);
  }

  confirmRestartExercises(): void {
    this.showRestartConfirm = false;
    this.sessionStorage.clear(this.moduleId);
    this.router.navigate(['/modulos', this.moduleId, 'exercicios']);
  }

  cancelRestartExercises(): void {
    this.showRestartConfirm = false;
  }
}
