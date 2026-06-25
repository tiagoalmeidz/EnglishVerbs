import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Exercise, VerbModule } from '../../core/models';
import { ReviewItem } from '../../core/models/review.model';
import { ContentService } from '../../core/services/content.service';
import { ReviewService } from '../../core/services/review.service';

interface ReviewListItem extends ReviewItem {
  prompt: string;
  moduleTitle: string;
  moduleIcon: string;
  isDue: boolean;
}

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss']
})
export class ReviewComponent implements OnInit {
  dueTodayCount = 0;
  items$: Observable<ReviewListItem[]>;

  constructor(
    private review: ReviewService,
    private content: ContentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dueTodayCount = this.review.getDueTodayCount();
    this.items$ = this.buildList$();
  }

  startReview(): void {
    if (this.dueTodayCount === 0) {
      return;
    }
    this.router.navigate(['/revisao', 'sessao']);
  }

  formatDate(date: string): string {
    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
  }

  private buildList$(): Observable<ReviewListItem[]> {
    const items = this.review.getAllItems();
    const today = new Date().toISOString().split('T')[0];

    if (items.length === 0) {
      return of([]);
    }

    return forkJoin({
      modules: this.content.getModules(),
      exercises: forkJoin(
        items.map(item =>
          this.content.getExercise(item.moduleId, item.exerciseId).pipe(
            map(exercise => ({ item, exercise }))
          )
        )
      )
    }).pipe(
      map(({ modules, exercises }) =>
        exercises.map(({ item, exercise }) => {
          const module = modules.find(entry => entry.id === item.moduleId);
          return {
            ...item,
            prompt: exercise ? exercise.prompt : item.exerciseId,
            moduleTitle: module ? module.title : item.moduleId,
            moduleIcon: module ? module.icon : 'book-open',
            isDue: item.dueDate <= today
          };
        })
      )
    );
  }
}
