import { Component, Input } from '@angular/core';

export type BadgeVariant = 'positive' | 'negative' | 'warning' | 'neutral';

@Component({
  selector: 'evm-badge',
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'neutral';
  @Input() label = '';
}
