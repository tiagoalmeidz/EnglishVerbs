import { Injectable } from '@angular/core';
import { ModuleExerciseSessionState } from '../models';
import { ModuleId } from '../models/user-progress.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'evm_module_exercise_sessions';

@Injectable({ providedIn: 'root' })
export class ExerciseSessionStorageService {
  constructor(private storage: StorageService) {}

  load(moduleId: ModuleId): ModuleExerciseSessionState | null {
    const sessions = this.storage.getItem<Record<ModuleId, ModuleExerciseSessionState>>(
      STORAGE_KEY,
      {} as Record<ModuleId, ModuleExerciseSessionState>
    );
    return sessions[moduleId] || null;
  }

  save(state: ModuleExerciseSessionState): void {
    const sessions = this.storage.getItem<Record<ModuleId, ModuleExerciseSessionState>>(
      STORAGE_KEY,
      {} as Record<ModuleId, ModuleExerciseSessionState>
    );
    sessions[state.moduleId as ModuleId] = state;
    this.storage.setItem(STORAGE_KEY, sessions);
  }

  clear(moduleId: ModuleId): void {
    const sessions = this.storage.getItem<Record<ModuleId, ModuleExerciseSessionState>>(
      STORAGE_KEY,
      {} as Record<ModuleId, ModuleExerciseSessionState>
    );
    delete sessions[moduleId];
    this.storage.setItem(STORAGE_KEY, sessions);
  }

  hasCompletedAllExercises(moduleId: ModuleId, totalExercises: number): boolean {
    if (totalExercises <= 0) {
      return false;
    }

    const session = this.load(moduleId);
    if (!session) {
      return false;
    }

    return Object.keys(session.answers).length >= totalExercises;
  }

  hasActiveSession(moduleId: ModuleId): boolean {
    const session = this.load(moduleId);
    if (!session || session.finished) {
      return false;
    }

    return session.currentRoundExerciseIds.length > 0;
  }
}
