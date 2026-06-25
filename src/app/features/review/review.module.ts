import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ExercisesModule } from '../exercises/exercises.module';
import { ReviewComponent } from './review.component';
import { ReviewSessionComponent } from './review-session/review-session.component';

const routes: Routes = [
  { path: 'sessao', component: ReviewSessionComponent },
  { path: '', component: ReviewComponent }
];

@NgModule({
  declarations: [ReviewComponent, ReviewSessionComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule, ExercisesModule]
})
export class ReviewModule {}
