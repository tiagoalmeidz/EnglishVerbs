import { Component, OnInit } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ModuleWithStatus, VerbModule } from '../../core/models';
import { ContentService } from '../../core/services/content.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  modules$: Observable<ModuleWithStatus[]>;

  constructor(
    private content: ContentService,
    public progress: ProgressService
  ) {}

  ngOnInit(): void {
    this.modules$ = combineLatest([
      this.content.getModules(),
      this.progress.progress$
    ]).pipe(
      map(([modules, userProgress]) =>
        modules.map((module: VerbModule) => ({
          ...module,
          status: userProgress.modules[module.id].status
        }))
      )
    );
  }
}
