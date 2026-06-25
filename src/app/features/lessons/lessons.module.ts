import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ModuleLessonsComponent } from './module-lessons/module-lessons.component';
import { LessonDetailComponent } from './lesson-detail/lesson-detail.component';

const routes: Routes = [
  { path: ':moduleId/licoes/:lessonId', component: LessonDetailComponent },
  {
    path: ':moduleId/exercicios',
    loadChildren: () =>
      import('../exercises/exercises.module').then(m => m.ExercisesModule)
  },
  { path: ':moduleId', component: ModuleLessonsComponent }
];

@NgModule({
  declarations: [ModuleLessonsComponent, LessonDetailComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule]
})
export class LessonsModule {}
