import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ExerciseSessionComponent } from './exercise-session/exercise-session.component';
import { ExerciseMultipleChoiceComponent } from './components/exercise-multiple-choice/exercise-multiple-choice.component';
import { ExerciseTranslationComponent } from './components/exercise-translation/exercise-translation.component';
import { ExerciseWordOrderComponent } from './components/exercise-word-order/exercise-word-order.component';
import { ExerciseErrorIdComponent } from './components/exercise-error-id/exercise-error-id.component';
import { ExerciseFeedbackComponent } from './components/exercise-feedback/exercise-feedback.component';

const routes: Routes = [
  { path: '', component: ExerciseSessionComponent }
];

@NgModule({
  declarations: [
    ExerciseSessionComponent,
    ExerciseMultipleChoiceComponent,
    ExerciseTranslationComponent,
    ExerciseWordOrderComponent,
    ExerciseErrorIdComponent,
    ExerciseFeedbackComponent
  ],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes), SharedModule],
  exports: [
    ExerciseMultipleChoiceComponent,
    ExerciseTranslationComponent,
    ExerciseWordOrderComponent,
    ExerciseErrorIdComponent,
    ExerciseFeedbackComponent
  ]
})
export class ExercisesModule {}
