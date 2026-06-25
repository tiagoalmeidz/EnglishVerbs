import { Injectable } from '@angular/core';
import { VerbMasterSessionState } from '../models/review.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'evm_verb_master_session';

@Injectable({ providedIn: 'root' })
export class VerbMasterSessionStorageService {
  constructor(private storage: StorageService) {}

  load(): VerbMasterSessionState | null {
    return this.storage.getItem<VerbMasterSessionState | null>(STORAGE_KEY, null);
  }

  save(state: VerbMasterSessionState): void {
    this.storage.setItem(STORAGE_KEY, state);
  }

  clear(): void {
    this.storage.removeItem(STORAGE_KEY);
  }

  hasActiveSession(): boolean {
    const session = this.load();
    return !!(session && !session.finished && session.exercises.length > 0);
  }

  hasFinishedSession(): boolean {
    const session = this.load();
    return !!(session && session.finished);
  }
}
