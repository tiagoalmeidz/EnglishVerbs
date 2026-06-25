import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { AchievementId } from '../models/gamification.model';

@Injectable({ providedIn: 'root' })
export class AchievementNotificationService {
  private readonly queue: AchievementId[] = [];
  private readonly currentSubject = new BehaviorSubject<AchievementId | null>(null);
  readonly current$: Observable<AchievementId | null> = this.currentSubject.asObservable();

  enqueue(ids: AchievementId[]): void {
    ids.forEach(id => {
      if (!this.queue.includes(id) && this.currentSubject.value !== id) {
        this.queue.push(id);
      }
    });
    this.showNext();
  }

  dismiss(): void {
    this.currentSubject.next(null);
    if (this.queue.length > 0) {
      setTimeout(() => this.showNext(), 200);
    }
  }

  private showNext(): void {
    if (this.currentSubject.value || this.queue.length === 0) {
      return;
    }
    this.currentSubject.next(this.queue.shift() || null);
  }
}
