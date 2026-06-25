import { Component, Input } from '@angular/core';

@Component({
  selector: 'evm-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.scss']
})
export class ProgressBarComponent {
  @Input() value = 0;
  @Input() label = '';

  get clampedValue(): number {
    return Math.max(0, Math.min(100, this.value));
  }
}
