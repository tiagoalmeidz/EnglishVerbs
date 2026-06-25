import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ShellComponent } from './layout/components/shell/shell.component';

const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'modulos',
        loadChildren: () =>
          import('./features/lessons/lessons.module').then(m => m.LessonsModule)
      },
      {
        path: 'estatisticas',
        loadChildren: () =>
          import('./features/statistics/statistics.module').then(m => m.StatisticsModule)
      },
      {
        path: 'revisao',
        loadChildren: () =>
          import('./features/review/review.module').then(m => m.ReviewModule)
      },
      {
        path: 'verb-master',
        loadChildren: () =>
          import('./features/verb-master/verb-master.module').then(m => m.VerbMasterModule)
      },
      {
        path: '**',
        loadChildren: () =>
          import('./features/not-found/not-found.module').then(m => m.NotFoundModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
