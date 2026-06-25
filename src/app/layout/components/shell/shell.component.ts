import { Component, OnInit } from '@angular/core';
import { AchievementNotificationService } from '../../../core/services/achievement-notification.service';
import { AchievementId } from '../../../core/models/gamification.model';

@Component({
  selector: 'app-shell',
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.scss']
})
export class ShellComponent implements OnInit {
  currentAchievement: AchievementId | null = null;

  constructor(private achievementNotifications: AchievementNotificationService) {}

  ngOnInit(): void {
    this.achievementNotifications.current$.subscribe(id => {
      this.currentAchievement = id;
    });
  }

  dismissAchievement(): void {
    this.achievementNotifications.dismiss();
  }
}
