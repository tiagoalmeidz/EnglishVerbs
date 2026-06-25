import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';
import {
  ContentStats,
  ExercisesManifest,
  LessonsManifest,
  Lesson,
  Exercise,
  ModulesManifest,
  VerbModule
} from '../models';
import { ModuleId } from '../models/user-progress.model';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private modulesCache$: Observable<VerbModule[]>;

  constructor(private http: HttpClient) {
    this.modulesCache$ = this.http
      .get<ModulesManifest>('assets/content/modules.json')
      .pipe(
        map(data => data.modules.sort((a, b) => a.order - b.order)),
        catchError(() => of([])),
        shareReplay(1)
      );
  }

  getModules(): Observable<VerbModule[]> {
    return this.modulesCache$;
  }

  getLessons(moduleId: ModuleId | string): Observable<Lesson[]> {
    return this.http
      .get<LessonsManifest>(`assets/content/lessons/${moduleId}.json`)
      .pipe(
        map(data => data.lessons.sort((a, b) => a.order - b.order)),
        catchError(() => of([]))
      );
  }

  getLesson(moduleId: ModuleId | string, lessonId: string): Observable<Lesson | undefined> {
    return this.getLessons(moduleId).pipe(
      map(lessons => lessons.find(lesson => lesson.id === lessonId))
    );
  }

  getExercises(moduleId: ModuleId | string): Observable<Exercise[]> {
    return this.http
      .get<ExercisesManifest>(`assets/content/exercises/${moduleId}.json`)
      .pipe(
        map(data => data.exercises),
        catchError(() => of([]))
      );
  }

  getExercise(moduleId: ModuleId | string, exerciseId: string): Observable<Exercise | undefined> {
    return this.getExercises(moduleId).pipe(
      map(exercises => exercises.find(exercise => exercise.id === exerciseId))
    );
  }

  getContentStats(): Observable<ContentStats> {
    return this.getModules().pipe(
      map(modules => ({
        modules: modules.length,
        totalLessons: modules.reduce((sum, m) => sum + m.lessonCount, 0),
        totalExercises: modules.reduce((sum, m) => sum + m.exerciseCount, 0)
      }))
    );
  }
}
