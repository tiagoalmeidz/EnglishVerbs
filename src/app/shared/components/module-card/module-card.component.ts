import { Component, Input } from '@angular/core';
import { ModuleId, ModuleStatus } from '../../../core/models/user-progress.model';

@Component({
  selector: 'evm-module-card',
  templateUrl: './module-card.component.html',
  styleUrls: ['./module-card.component.scss']
})
export class ModuleCardComponent {
  @Input() moduleId: ModuleId | string = '';
  @Input() icon = 'book-open';
  @Input() title = '';
  @Input() description = '';
  @Input() status: ModuleStatus = 'not_started';
  @Input() lessonCount = 0;
  @Input() exerciseCount = 0;

  get statusLabel(): string {
    switch (this.status) {
      case 'completed':
        return 'Concluído';
      case 'in_progress':
        return 'Em andamento';
      default:
        return 'Não iniciado';
    }
  }

  get badgeVariant(): 'positive' | 'warning' | 'neutral' {
    switch (this.status) {
      case 'completed':
        return 'positive';
      case 'in_progress':
        return 'warning';
      default:
        return 'neutral';
    }
  }
}
