import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslationExercise } from '../../../../core/models';

@Component({
  selector: 'app-exercise-translation',
  templateUrl: './exercise-translation.component.html',
  styleUrls: ['./exercise-translation.component.scss']
})
export class ExerciseTranslationComponent {
  @Input() exercise: TranslationExercise;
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
