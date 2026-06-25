import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Exercise } from '../models';
import { MODULE_IDS, ModuleId, UserProgress } from '../models/user-progress.model';
import { VERB_MASTER_PASS_PERCENT, VERB_MASTER_QUESTION_COUNT } from '../models/review.model';
import { ContentService } from './content.service';

@Injectable({ providedIn: 'root' })
export class VerbMasterService {
  private allExercisesCache$: Observable<Exercise[]>;

  constructor(private content: ContentService) {
    this.allExercisesCache$ = forkJoin(
      MODULE_IDS.map(moduleId => this.content.getExercises(moduleId))
    ).pipe(
      map(groups => groups.reduce((all, group) => all.concat(group), [])),
      shareReplay(1)
    );
  }

  getAllExercises(): Observable<Exercise[]> {
    return this.allExercisesCache$;
  }

  isEligible(progress: UserProgress): boolean {
    return MODULE_IDS.every(id => progress.modules[id].status !== 'not_started');
  }

  buildSession(): Observable<Exercise[]> {
    return this.allExercisesCache$.pipe(
      map(exercises => this.shuffle(exercises).slice(0, VERB_MASTER_QUESTION_COUNT))
    );
  }

  toExerciseRefs(exercises: Exercise[]) {
    return exercises.map(exercise => ({
      moduleId: exercise.moduleId,
      exerciseId: exercise.id
    }));
  }

  resolveExercises(refs: { moduleId: string; exerciseId: string }[]): Observable<Exercise[]> {
    if (refs.length === 0) {
      return of([]);
    }

    return forkJoin(
      refs.map(ref =>
        this.content.getExercise(ref.moduleId, ref.exerciseId).pipe(
          map(exercise => exercise as Exercise)
        )
      )
    ).pipe(
      map(exercises => exercises.filter((exercise): exercise is Exercise => !!exercise))
    );
  }

  passedCertification(correct: number, total: number): boolean {
    if (total === 0) {
      return false;
    }
    return Math.round((correct / total) * 100) >= VERB_MASTER_PASS_PERCENT;
  }

  private shuffle<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}
