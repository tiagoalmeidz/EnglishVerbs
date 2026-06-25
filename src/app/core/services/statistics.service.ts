import { Injectable } from '@angular/core';
import { MODULE_IDS, ModuleId, UserProgress } from '../models';

export interface PeriodAccuracy {
  label: string;
  total: number;
  correct: number;
  accuracy: number;
}

export interface ModuleAccuracyStat {
  moduleId: ModuleId;
  title: string;
  icon: string;
  accuracy: number;
  total: number;
  correct: number;
}

@Injectable({ providedIn: 'root' })
export class StatisticsService {
  getOverallAccuracy(progress: UserProgress): number {
    let correct = 0;
    let total = 0;
    MODULE_IDS.forEach(id => {
      correct += progress.modules[id].correctCount;
      total += progress.modules[id].totalAttempts;
    });
    if (total === 0) {
      return 0;
    }
    return Math.round((correct / total) * 100);
  }

  getModuleStats(progress: UserProgress, modules: { id: ModuleId; title: string; icon: string }[]): ModuleAccuracyStat[] {
    return modules.map(module => {
      const mp = progress.modules[module.id];
      return {
        moduleId: module.id,
        title: module.title,
        icon: module.icon,
        total: mp.totalAttempts,
        correct: mp.correctCount,
        accuracy: mp.totalAttempts > 0 ? Math.round((mp.correctCount / mp.totalAttempts) * 100) : 0
      };
    });
  }

  getWeeklyStats(progress: UserProgress, weeks = 4): PeriodAccuracy[] {
    return this.groupByPeriod(progress, weeks, 'week');
  }

  getMonthlyStats(progress: UserProgress, months = 6): PeriodAccuracy[] {
    return this.groupByPeriod(progress, months, 'month');
  }

  private groupByPeriod(
    progress: UserProgress,
    count: number,
    unit: 'week' | 'month'
  ): PeriodAccuracy[] {
    const buckets: PeriodAccuracy[] = [];
    const now = new Date();

    for (let i = count - 1; i >= 0; i--) {
      const start = new Date(now);
      if (unit === 'week') {
        start.setDate(start.getDate() - (i + 1) * 7);
        const end = new Date(start);
        end.setDate(end.getDate() + 7);
        buckets.push({
          label: this.formatWeekLabel(start),
          total: 0,
          correct: 0,
          accuracy: 0,
          _start: start.getTime(),
          _end: end.getTime()
        } as PeriodAccuracy & { _start: number; _end: number });
      } else {
        start.setMonth(start.getMonth() - i, 1);
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setMonth(end.getMonth() + 1);
        buckets.push({
          label: this.formatMonthLabel(start),
          total: 0,
          correct: 0,
          accuracy: 0,
          _start: start.getTime(),
          _end: end.getTime()
        } as PeriodAccuracy & { _start: number; _end: number });
      }
    }

    progress.exerciseHistory.forEach(attempt => {
      const time = new Date(attempt.timestamp).getTime();
      const bucket = buckets.find(b => {
        const bb = b as PeriodAccuracy & { _start: number; _end: number };
        return time >= bb._start && time < bb._end;
      });
      if (bucket) {
        bucket.total += 1;
        if (attempt.correct) {
          bucket.correct += 1;
        }
      }
    });

    return buckets.map(b => ({
      label: b.label,
      total: b.total,
      correct: b.correct,
      accuracy: b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0
    }));
  }

  private formatWeekLabel(date: Date): string {
    return `${date.getDate()}/${date.getMonth() + 1}`;
  }

  private formatMonthLabel(date: Date): string {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return `${months[date.getMonth()]}/${date.getFullYear()}`;
  }
}
