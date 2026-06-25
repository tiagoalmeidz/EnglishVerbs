import { Component, Input } from '@angular/core';
import { resolveAppIconName } from '../../icons/app-icons';

@Component({
  selector: 'evm-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss']
})
export class IconComponent {
  @Input() name = 'book-open';
  @Input() size = 20;
  @Input() boxed = false;
  @Input() boxSize = 40;
  @Input() alt = '';

  get iconName(): string {
    return resolveAppIconName(this.name);
  }

  get src(): string {
    return `assets/icons/${this.iconName}.svg`;
  }
}
