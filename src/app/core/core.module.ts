import { NgModule, Optional, SkipSelf } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ProgressRepository } from './repositories/progress.repository';
import { LocalStorageProgressRepository } from './repositories/local-storage-progress.repository';

@NgModule({
  imports: [HttpClientModule],
  providers: [
    { provide: ProgressRepository, useClass: LocalStorageProgressRepository }
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parent: CoreModule) {
    if (parent) {
      throw new Error('CoreModule is already loaded. Import it in AppModule only.');
    }
  }
}
