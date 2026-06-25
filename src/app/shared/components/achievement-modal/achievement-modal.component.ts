import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AchievementId, ACHIEVEMENTS } from '../../../core/models/gamification.model';

@Component({
  selector: 'evm-achievement-modal',
  templateUrl: './achievement-modal.component.html',
  styleUrls: ['./achievement-modal.component.scss']
})
export class AchievementModalComponent {
  @Input() achievementId: AchievementId | null = null;

  @Output() closed = new EventEmitter<void>();

  get achievement() {
    return this.achievementId ? ACHIEVEMENTS[this.achievementId] : null;
  }

  close(): void {
    this.closed.emit();
  }
}
