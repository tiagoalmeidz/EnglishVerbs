import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { Lesson, VerbModule } from '../../../core/models';
import { AchievementId } from '../../../core/models/gamification.model';
import { ModuleId } from '../../../core/models/user-progress.model';
import { ContentService } from '../../../core/services/content.service';
import { ProgressService } from '../../../core/services/progress.service';

interface LessonContext {
  module: VerbModule;
  lesson: Lesson;
  lessons: Lesson[];
  currentIndex: number;
  totalLessons: number;
  completed: boolean;
  progressPercent: number;
}

@Component({
  selector: 'app-lesson-detail',
  templateUrl: './lesson-detail.component.html',
  styleUrls: ['./lesson-detail.component.scss']
})
export class LessonDetailComponent implements OnInit {
  context$: Observable<LessonContext | null>;
  moduleId: ModuleId;
  lessonId: string;
  justCompleted = false;
  unlockedAchievements: AchievementId[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private content: ContentService,
    public progress: ProgressService
  ) {}

  ngOnInit(): void {
    this.context$ = this.route.paramMap.pipe(
      switchMap(params => {
        this.moduleId = params.get('moduleId') as ModuleId;
        this.lessonId = params.get('lessonId') as string;
        this.progress.markModuleInProgress(this.moduleId);

        return combineLatest([
          this.content.getModules(),
          this.content.getLessons(this.moduleId),
          this.progress.progress$
        ]).pipe(
          map(([modules, lessons, userProgress]) => {
            const module = modules.find(m => m.id === this.moduleId);
            const lesson = lessons.find(l => l.id === this.lessonId);
            if (!module || !lesson) {
              return null;
            }

            const currentIndex = lessons.findIndex(l => l.id === this.lessonId);
            const completedCount = userProgress.modules[this.moduleId].lessonsCompleted.length;

            return {
              module,
              lesson,
              lessons,
              currentIndex,
              totalLessons: lessons.length,
              completed: userProgress.modules[this.moduleId].lessonsCompleted.includes(lesson.id),
              progressPercent: lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0
            };
          }),
          tap(() => {
            this.justCompleted = false;
            this.unlockedAchievements = [];
          })
        );
      })
    );
  }

  completeLesson(context: LessonContext): void {
    const result = this.progress.completeLesson(
      this.moduleId,
      context.lesson.id,
      context.totalLessons
    );
    if (result.completed) {
      this.justCompleted = true;
      this.unlockedAchievements = result.newAchievements;
    }
  }

  goToPrevious(context: LessonContext): void {
    if (context.currentIndex > 0) {
      const prev = context.lessons[context.currentIndex - 1];
      this.router.navigate(['/modulos', this.moduleId, 'licoes', prev.id]);
    }
  }

  goToNext(context: LessonContext): void {
    if (context.currentIndex < context.lessons.length - 1) {
      const next = context.lessons[context.currentIndex + 1];
      this.router.navigate(['/modulos', this.moduleId, 'licoes', next.id]);
    }
  }

  hasPrevious(context: LessonContext): boolean {
    return context.currentIndex > 0;
  }

  hasNext(context: LessonContext): boolean {
    return context.currentIndex < context.lessons.length - 1;
  }
}
