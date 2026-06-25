import { Component, Input } from '@angular/core';

export type CardVariant = 'content' | 'sage' | 'green' | 'dark';

@Component({
  selector: 'evm-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Input() variant: CardVariant = 'content';
  @Input() clickable = false;
}
