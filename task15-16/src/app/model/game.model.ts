// MODEL: данные и правила игры. Чистый TypeScript без Angular и без DOM.

export const CODE_LENGTH = 4;
export const MIN_ROWS = 6;

export type TileStatus = 'bull' | 'cow' | 'miss';

export interface Guess {
  guess: string;
  bulls: number;
  cows: number;
}

export type ValidationResult = { valid: true } | { valid: false; message: string };

export function generateCode(random: () => number = Math.random): string {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  let result = '';
  while (result.length < CODE_LENGTH) {
    const idx = Math.floor(random() * digits.length);
    result += digits.splice(idx, 1)[0];
  }
  return result;
}

export function validateGuess(value: string): ValidationResult {
  const str = String(value).trim();

  if (str.length !== CODE_LENGTH) {
    return { valid: false, message: `Введите ${CODE_LENGTH} цифры` };
  }
  if (!/^[0-9]+$/.test(str)) {
    return { valid: false, message: 'Допустимы только цифры (без букв и символов)' };
  }
  if (new Set(str).size !== CODE_LENGTH) {
    return { valid: false, message: 'Все цифры должны быть разными' };
  }
  return { valid: true };
}

export function countBullsAndCows(hiddenCode: string, guess: string): { bulls: number; cows: number } {
  let bulls = 0;
  let cows = 0;
  for (let i = 0; i < CODE_LENGTH; i++) {
    if (hiddenCode[i] === guess[i]) {
      bulls++;
    } else if (hiddenCode.includes(guess[i])) {
      cows++;
    }
  }
  return { bulls, cows };
}

/** Статус каждой цифры попытки: бык, корова или «такой цифры нет». */
export function getTileStatuses(hiddenCode: string, guess: string): TileStatus[] {
  return Array.from({ length: CODE_LENGTH }, (_, i) => {
    if (hiddenCode[i] === guess[i]) return 'bull';
    return hiddenCode.includes(guess[i]) ? 'cow' : 'miss';
  });
}

export function pluralize(n: number, one: string, few: string, many: string): string {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

export function formatResult(bulls: number, cows: number): string {
  const b = `${bulls} ${pluralize(bulls, 'бык', 'быка', 'быков')}`;
  const c = `${cows} ${pluralize(cows, 'корова', 'коровы', 'коров')}`;
  return `${b}, ${c}`;
}
