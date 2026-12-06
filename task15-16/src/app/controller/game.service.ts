import { Injectable } from '@angular/core';
import {
  CODE_LENGTH,
  Guess,
  TileStatus,
  countBullsAndCows,
  generateCode,
  getTileStatuses,
  validateGuess,
} from '../model/game.model';

export type SubmitResult = { ok: true } | { ok: false; error: string };

@Injectable({ providedIn: 'root' })
export class GameService {
  private hiddenCode = '';
  history: Guess[] = [];
  isOver = false;

  constructor() {
    this.newGame();
  }

  get attempts(): number {
    return this.history.length;
  }

  newGame(): void {
    this.hiddenCode = generateCode();
    this.history = [];
    this.isOver = false;
  }

  submit(value: string): SubmitResult {
    if (this.isOver) return { ok: false, error: 'Игра окончена' };

    const check = validateGuess(value);
    if (!check.valid) return { ok: false, error: check.message };

    const guess = value.trim();
    const { bulls, cows } = countBullsAndCows(this.hiddenCode, guess);
    this.history = [...this.history, { guess, bulls, cows }];
    if (bulls === CODE_LENGTH) this.isOver = true;
    return { ok: true };
  }

  statusesOf(guess: string): TileStatus[] {
    return getTileStatuses(this.hiddenCode, guess);
  }

  /** Лучший известный статус для каждой цифры (для подсветки экранной клавиатуры). */
  get keyStatuses(): Record<string, TileStatus> {
    const priority: TileStatus[] = ['miss', 'cow', 'bull'];
    const best: Record<string, TileStatus> = {};
    for (const item of this.history) {
      const statuses = this.statusesOf(item.guess);
      [...item.guess].forEach((digit, i) => {
        const current = best[digit];
        if (current === undefined || priority.indexOf(statuses[i]) > priority.indexOf(current)) {
          best[digit] = statuses[i];
        }
      });
    }
    return best;
  }
}
