import { Injectable } from '@angular/core';
import { ReviewItem, REVIEW_INTERVALS, ReviewQueueState } from '../models/review.model';
import { ModuleId } from '../models/user-progress.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'evm_review_queue';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  constructor(private storage: StorageService) {}

  load(): ReviewQueueState {
    return this.storage.getItem<ReviewQueueState>(STORAGE_KEY, { items: [] });
  }

  save(state: ReviewQueueState): void {
    this.storage.setItem(STORAGE_KEY, state);
  }

  enqueueWrong(exerciseId: string, moduleId: ModuleId): void {
    const state = this.load();
    const tomorrow = this.addDays(this.today(), REVIEW_INTERVALS.afterError);
    const existing = state.items.find(item => item.exerciseId === exerciseId);

    if (existing) {
      existing.dueDate = tomorrow;
      existing.consecutiveCorrect = 0;
    } else {
      state.items.push({
        exerciseId,
        moduleId,
        dueDate: tomorrow,
        consecutiveCorrect: 0,
        addedAt: new Date().toISOString()
      });
    }

    this.save(state);
  }

  recordReviewResult(exerciseId: string, correct: boolean): void {
    const state = this.load();
    const item = state.items.find(entry => entry.exerciseId === exerciseId);
    if (!item) {
      return;
    }

    if (!correct) {
      item.dueDate = this.addDays(this.today(), REVIEW_INTERVALS.afterError);
      item.consecutiveCorrect = 0;
      this.save(state);
      return;
    }

    item.consecutiveCorrect += 1;

    if (item.consecutiveCorrect >= 2) {
      state.items = state.items.filter(entry => entry.exerciseId !== exerciseId);
    } else {
      item.dueDate = this.addDays(this.today(), REVIEW_INTERVALS.firstCorrect);
    }

    this.save(state);
  }

  getDueToday(): ReviewItem[] {
    const today = this.today();
    return this.load()
      .items.filter(item => item.dueDate <= today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  getAllItems(): ReviewItem[] {
    return this.load().items.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  getDueTodayCount(): number {
    return this.getDueToday().length;
  }

  private today(): string {
    return new Date().toISOString().split('T')[0];
  }

  private addDays(dateStr: string, days: number): string {
    const date = new Date(`${dateStr}T12:00:00`);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }
}
