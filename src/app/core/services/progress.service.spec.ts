import { TestBed } from '@angular/core/testing';
import { ProgressService } from './progress.service';
import { ProgressRepository } from '../repositories/progress.repository';
import { XpService } from './xp.service';
import { AchievementService } from './achievement.service';
import { AchievementNotificationService } from './achievement-notification.service';
import { ReviewService } from './review.service';
import { createDefaultUserProgress } from '../models';

class InMemoryProgressRepository extends ProgressRepository {
  private data = createDefaultUserProgress();

  load() {
    return this.data;
  }

  save(progress: typeof this.data) {
    this.data = progress;
  }
}

describe('ProgressService', () => {
  let service: ProgressService;
  let reviewService: ReviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProgressService,
        XpService,
        AchievementService,
        AchievementNotificationService,
        ReviewService,
        { provide: ProgressRepository, useClass: InMemoryProgressRepository }
      ]
    });

    service = TestBed.inject(ProgressService);
    reviewService = TestBed.inject(ReviewService);
  });

  it('awards xp and increments attempts on correct answers', () => {
    const result = service.recordExerciseAttempt('to-be', 'to-be-ex-01', true, 10);

    expect(result.correct).toBe(true);
    expect(result.xpGained).toBeGreaterThan(0);
    expect(service.snapshot.modules['to-be'].totalAttempts).toBe(1);
    expect(service.snapshot.modules['to-be'].correctCount).toBe(1);
  });

  it('enqueues wrong answers for review', () => {
    service.recordExerciseAttempt('to-be', 'to-be-ex-02', false, 10);
    const items = reviewService.getAllItems();

    expect(items.length).toBe(1);
    expect(items[0].exerciseId).toBe('to-be-ex-02');
  });

  it('certifies verb master once', () => {
    const first = service.certifyVerbMaster();
    const second = service.certifyVerbMaster();

    expect(first.certified).toBe(true);
    expect(second.certified).toBe(false);
    expect(service.isVerbMasterCertified()).toBe(true);
  });
});
