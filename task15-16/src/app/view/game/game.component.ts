import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameService } from '../../controller/game.service';
import { CODE_LENGTH, MIN_ROWS, TileStatus, formatResult, pluralize } from '../../model/game.model';

interface Tile {
  char: string;
  cls: TileStatus | 'filled' | '';
}

@Component({
  selector: 'app-game',
  imports: [FormsModule, NgClass, NgFor, NgIf],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
})
export class GameComponent {
  // Состояние самого представления: что набрано в поле и текст ошибки.
  guess = '';
  error = '';

  readonly codeLength = CODE_LENGTH;
  readonly keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  readonly formatResult = formatResult;

  // Сервис внедряется через конструктор (DI).
  constructor(protected readonly game: GameService) {}

  get winText(): string {
    const n = this.game.attempts;
    return `Победа! Угадано за ${n} ${pluralize(n, 'попытку', 'попытки', 'попыток')}`;
  }

  /** Строки сетки: прошлые попытки, строка ввода и пустые строки до MIN_ROWS. */
  get rows(): Tile[][] {
    const rows: Tile[][] = this.game.history.map((item) => {
      const statuses = this.game.statusesOf(item.guess);
      return [...item.guess].map((char, i) => ({ char, cls: statuses[i] }));
    });

    if (!this.game.isOver) {
      rows.push(
        Array.from({ length: CODE_LENGTH }, (_, i) => {
          const char = this.guess[i] ?? '';
          return { char, cls: char ? 'filled' : '' };
        }),
      );
    }

    while (rows.length < MIN_ROWS) {
      rows.push(Array.from({ length: CODE_LENGTH }, () => ({ char: '', cls: '' as const })));
    }
    return rows;
  }

  onInput(): void {
    this.error = '';
  }

  onSubmit(): void {
    const result = this.game.submit(this.guess);
    if (result.ok) {
      this.guess = '';
      this.error = '';
    } else {
      this.error = result.error;
    }
  }

  onKey(digit: string): void {
    if (this.game.isOver || this.guess.length >= CODE_LENGTH) return;
    this.guess += digit;
    this.error = '';
  }

  onBackspace(): void {
    this.guess = this.guess.slice(0, -1);
    this.error = '';
  }

  newGame(): void {
    this.game.newGame();
    this.guess = '';
    this.error = '';
  }
}
