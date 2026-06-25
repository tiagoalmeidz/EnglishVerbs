import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { StatisticsComponent } from './statistics.component';

const routes: Routes = [
  { path: '', component: StatisticsComponent }
];

@NgModule({
  declarations: [StatisticsComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule]
})
export class StatisticsModule {}
