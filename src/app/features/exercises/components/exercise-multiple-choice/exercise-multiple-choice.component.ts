import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MultipleChoiceExercise } from '../../../../core/models';

@Component({
  selector: 'app-exercise-multiple-choice',
  templateUrl: './exercise-multiple-choice.component.html',
  styleUrls: ['./exercise-multiple-choice.component.scss']
})
export class ExerciseMultipleChoiceComponent {
  @Input() exercise: MultipleChoiceExercise;
  @Input() disabled = false;
  @Output() submitted = new EventEmitter<number>();

  selectedIndex: number | null = null;

  select(index: number): void {
    if (this.disabled) {
      return;
    }
    this.selectedIndex = index;
  }

  submit(): void {
    if (this.disabled || this.selectedIndex === null) {
      return;
    }
    this.submitted.emit(this.selectedIndex);
  }
}
