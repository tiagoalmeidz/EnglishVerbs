import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ErrorIdentificationExercise } from '../../../../core/models';

@Component({
  selector: 'app-exercise-error-id',
  templateUrl: './exercise-error-id.component.html',
  styleUrls: ['./exercise-error-id.component.scss']
})
export class ExerciseErrorIdComponent {
  @Input() exercise: ErrorIdentificationExercise;
  @Input() disabled = false;
  @Output() submitted = new EventEmitter<string>();

  answer = '';

  submit(): void {
    if (this.disabled || !this.answer.trim()) {
      return;
    }
    this.submitted.emit(this.answer.trim());
  }
}
