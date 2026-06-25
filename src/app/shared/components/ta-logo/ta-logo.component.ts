import { Component, Input } from '@angular/core';

export type TaLogoVariant = 'default' | 'light';

@Component({
  selector: 'evm-ta-logo',
  template: `
    <img
      class="ta-logo"
      [src]="logoSrc"
      alt="Tiago Almeida"
      [style.width.px]="size"
      [style.height.px]="size"
      draggable="false"
      decoding="async"
    />
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        line-height: 0;
        flex-shrink: 0;
      }

      .ta-logo {
        display: block;
        object-fit: contain;
      }
    `
  ]
})
export class TaLogoComponent {
  @Input() size = 40;
  @Input() variant: TaLogoVariant = 'default';

  get logoSrc(): string {
    return this.variant === 'light'
      ? 'assets/images/TALogo-light.svg'
      : 'assets/images/TALogo.svg';
  }
}
