import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { WordOrderExercise } from '../../../../core/models';

@Component({
  selector: 'app-exercise-word-order',
  templateUrl: './exercise-word-order.component.html',
  styleUrls: ['./exercise-word-order.component.scss']
})
export class ExerciseWordOrderComponent implements OnChanges {
  @Input() exercise!: WordOrderExercise;
  @Input() disabled = false;
  @Output() submitted = new EventEmitter<string[]>();

  pool: string[] = [];
  selected: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.exercise?.currentValue) {
      this.reset();
    }
  }

  pickWord(word: string, index: number): void {
    if (this.disabled) {
      return;
    }
    this.selected = [...this.selected, word];
    this.pool = this.pool.filter((_, i) => i !== index);
  }

  removeWord(word: string, index: number): void {
    if (this.disabled) {
      return;
    }
    this.pool = [...this.pool, word];
    this.selected = this.selected.filter((_, i) => i !== index);
  }

  reset(): void {
    this.pool = this.shuffle([...this.exercise.words]);
    this.selected = [];
  }

  submit(): void {
    if (this.disabled || this.selected.length === 0) {
      return;
    }
    this.submitted.emit([...this.selected]);
  }

  private shuffle(words: string[]): string[] {
    const arr = [...words];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
