import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ExercisesModule } from '../exercises/exercises.module';
import { VerbMasterComponent } from './verb-master.component';
import { VerbMasterSessionComponent } from './verb-master-session/verb-master-session.component';

const routes: Routes = [
  { path: 'desafio', component: VerbMasterSessionComponent },
  { path: '', component: VerbMasterComponent }
];

@NgModule({
  declarations: [VerbMasterComponent, VerbMasterSessionComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule, ExercisesModule]
})
export class VerbMasterModule {}
