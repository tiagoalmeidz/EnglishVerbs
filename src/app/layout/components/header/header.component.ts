import { Component } from '@angular/core';
import { ProgressService } from '../../../core/services/progress.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(public progress: ProgressService) {}
}
