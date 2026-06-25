import { Injectable } from '@angular/core';
import { ProgressRepository } from './progress.repository';
import { createDefaultUserProgress, normalizeUserProgress, UserProgress } from '../models';
import { StorageService } from '../services/storage.service';

const STORAGE_KEY = 'evm_user_progress';

@Injectable()
export class LocalStorageProgressRepository extends ProgressRepository {
  constructor(private storage: StorageService) {
    super();
  }

  load(): UserProgress {
    const progress = this.storage.getItem<UserProgress>(STORAGE_KEY, createDefaultUserProgress());
    return normalizeUserProgress(progress);
  }

  save(progress: UserProgress): void {
    this.storage.setItem(STORAGE_KEY, progress);
  }
}
