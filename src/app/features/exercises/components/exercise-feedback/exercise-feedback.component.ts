import { Component, Input } from '@angular/core';
import { Exercise } from '../../../../core/models';

@Component({
  selector: 'app-exercise-feedback',
  templateUrl: './exercise-feedback.component.html',
  styleUrls: ['./exercise-feedback.component.scss']
})
export class ExerciseFeedbackComponent {
  @Input() correct = false;
  @Input() explanation = '';
  @Input() xpGained = 0;
  @Input() exercise: Exercise;
}
