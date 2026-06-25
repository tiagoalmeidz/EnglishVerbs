import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from './components/button/button.component';
import { CardComponent } from './components/card/card.component';
import { BadgeComponent } from './components/badge/badge.component';
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';
import { ModuleCardComponent } from './components/module-card/module-card.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { AchievementModalComponent } from './components/achievement-modal/achievement-modal.component';
import { TaLogoComponent } from './components/ta-logo/ta-logo.component';
import { IconComponent } from './components/icon/icon.component';

const COMPONENTS = [
  ButtonComponent,
  CardComponent,
  BadgeComponent,
  ProgressBarComponent,
  ModuleCardComponent,
  ConfirmDialogComponent,
  AchievementModalComponent,
  TaLogoComponent,
  IconComponent
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [CommonModule, RouterModule],
  exports: [...COMPONENTS, RouterModule]
})
export class SharedModule {}
