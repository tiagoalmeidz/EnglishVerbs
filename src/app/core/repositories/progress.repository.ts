import { UserProgress } from '../models';

export abstract class ProgressRepository {
  abstract load(): UserProgress;
  abstract save(progress: UserProgress): void;
}
