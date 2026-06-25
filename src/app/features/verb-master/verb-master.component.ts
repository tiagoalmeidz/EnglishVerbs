import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { VERB_MASTER_PASS_PERCENT, VERB_MASTER_QUESTION_COUNT } from '../../core/models/review.model';
import { ProgressService } from '../../core/services/progress.service';
import { VerbMasterSessionStorageService } from '../../core/services/verb-master-session-storage.service';
import { VerbMasterService } from '../../core/services/verb-master.service';

interface VerbMasterView {
  eligible: boolean;
  certified: boolean;
  questionCount: number;
  passPercent: number;
  hasActiveSession: boolean;
  hasFinishedSession: boolean;
  sessionProgress: string;
}

@Component({
  selector: 'app-verb-master',
  templateUrl: './verb-master.component.html',
  styleUrls: ['./verb-master.component.scss']
})
export class VerbMasterComponent implements OnInit {
  view$: Observable<VerbMasterView>;
  showRestartConfirm = false;

  constructor(
    public progress: ProgressService,
    private verbMaster: VerbMasterService,
    private sessionStorage: VerbMasterSessionStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.view$ = this.progress.progress$.pipe(
      map(userProgress => {
        const saved = this.sessionStorage.load();
        let sessionProgress = '';

        if (saved && !saved.finished) {
          sessionProgress = `${saved.currentIndex}/${saved.exercises.length} questões · ${saved.sessionCorrect} acertos`;
        } else if (saved && saved.finished && !saved.certified) {
          sessionProgress = `Último desafio: ${saved.sessionCorrect}/${saved.exercises.length} acertos`;
        }

        return {
          eligible: this.verbMaster.isEligible(userProgress),
          certified: userProgress.verbMasterCertified,
          questionCount: VERB_MASTER_QUESTION_COUNT,
          passPercent: VERB_MASTER_PASS_PERCENT,
          hasActiveSession: this.sessionStorage.hasActiveSession(),
          hasFinishedSession: this.sessionStorage.hasFinishedSession() && !userProgress.verbMasterCertified,
          sessionProgress
        };
      })
    );
  }

  continueChallenge(): void {
    this.router.navigate(['/verb-master', 'desafio']);
  }

  startChallenge(): void {
    const view = this.buildViewSnapshot();
    if (view.hasActiveSession || view.hasFinishedSession) {
      this.showRestartConfirm = true;
      return;
    }

    this.beginNewChallenge();
  }

  confirmRestartChallenge(): void {
    this.showRestartConfirm = false;
    this.beginNewChallenge();
  }

  cancelRestartChallenge(): void {
    this.showRestartConfirm = false;
  }

  private beginNewChallenge(): void {
    this.sessionStorage.clear();
    this.router.navigate(['/verb-master', 'desafio']);
  }

  private buildViewSnapshot(): VerbMasterView {
    const saved = this.sessionStorage.load();
    const snapshot = this.progress.snapshot;

    return {
      eligible: this.verbMaster.isEligible(snapshot),
      certified: snapshot.verbMasterCertified,
      questionCount: VERB_MASTER_QUESTION_COUNT,
      passPercent: VERB_MASTER_PASS_PERCENT,
      hasActiveSession: this.sessionStorage.hasActiveSession(),
      hasFinishedSession: this.sessionStorage.hasFinishedSession() && !snapshot.verbMasterCertified,
      sessionProgress: saved
        ? `${saved.currentIndex}/${saved.exercises.length}`
        : ''
    };
  }
}
