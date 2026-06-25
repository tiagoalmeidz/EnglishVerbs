import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ShellComponent } from './components/shell/shell.component';
import { HeaderComponent } from './components/header/header.component';

@NgModule({
  declarations: [ShellComponent, HeaderComponent],
  imports: [CommonModule, RouterModule, SharedModule],
  exports: [ShellComponent]
})
export class LayoutModule {}
