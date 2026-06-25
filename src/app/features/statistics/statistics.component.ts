import { Component, OnInit } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ACHIEVEMENTS, AchievementId } from '../../core/models/gamification.model';
import { VerbModule } from '../../core/models';
import { ContentService } from '../../core/services/content.service';
import { ProgressService } from '../../core/services/progress.service';
import {
  ModuleAccuracyStat,
  PeriodAccuracy,
  StatisticsService
} from '../../core/services/statistics.service';

interface StatisticsView {
  overallAccuracy: number;
  totalAttempts: number;
  moduleStats: ModuleAccuracyStat[];
  weekly: PeriodAccuracy[];
  monthly: PeriodAccuracy[];
  achievements: AchievementId[];
}

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit {
  stats$: Observable<StatisticsView>;

  constructor(
    public progress: ProgressService,
    private content: ContentService,
    private statistics: StatisticsService
  ) {}

  ngOnInit(): void {
    this.stats$ = combineLatest(
      this.progress.progress$,
      this.content.getModules()
    ).pipe(
      map(([userProgress, modules]) => ({
        overallAccuracy: this.statistics.getOverallAccuracy(userProgress),
        totalAttempts: userProgress.exerciseHistory.length,
        moduleStats: this.statistics.getModuleStats(
          userProgress,
          modules.map((m: VerbModule) => ({ id: m.id, title: m.title, icon: m.icon }))
        ),
        weekly: this.statistics.getWeeklyStats(userProgress),
        monthly: this.statistics.getMonthlyStats(userProgress),
        achievements: userProgress.achievements
      }))
    );
  }

  getAchievementTitle(id: AchievementId): string {
    return ACHIEVEMENTS[id].title;
  }

  getAchievementIcon(id: AchievementId): string {
    return ACHIEVEMENTS[id].icon;
  }

  isUnlocked(id: AchievementId, unlocked: AchievementId[]): boolean {
    return unlocked.includes(id);
  }

  allAchievementIds(): AchievementId[] {
    return Object.keys(ACHIEVEMENTS) as AchievementId[];
  }
}
