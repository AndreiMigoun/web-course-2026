import { beforeAll, describe, expect, it } from 'vitest';
import html from '@bulls/index.html?raw';
import source from '@bulls/script.js?raw';

let countBullsAndCows;
let validateGuess;

beforeAll(() => {
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  ({ countBullsAndCows, validateGuess } = new Function(
    `${source}\nreturn { countBullsAndCows, validateGuess };`
  )());
});

describe('countBullsAndCows', () => {
  it('обычный случай: 2 быка, 2 коровы', () => {
    expect(countBullsAndCows('1234', '1243')).toEqual({ bulls: 2, cows: 2 });
  });

  it('полное совпадение: 4 быка, 0 коров', () => {
    expect(countBullsAndCows('1234', '1234')).toEqual({ bulls: 4, cows: 0 });
  });

  it('все цифры не на своих местах: 0 быков, 4 коровы', () => {
    expect(countBullsAndCows('1234', '4321')).toEqual({ bulls: 0, cows: 4 });
  });

  it('нет совпадений: 0 быков, 0 коров', () => {
    expect(countBullsAndCows('1234', '5678')).toEqual({ bulls: 0, cows: 0 });
  });
});

describe('validateGuess', () => {
  it('принимает 4 разные цифры', () => {
    expect(validateGuess('1234')).toEqual({ valid: true });
  });

  it.each([
    ['пустую строку', ''],
    ['слишком короткий ввод', '123'],
    ['слишком длинный ввод', '12345'],
    ['буквы', '12ab'],
    ['повторяющиеся цифры', '1123'],
  ])('отклоняет %s', (_, value) => {
    expect(validateGuess(value).valid).toBe(false);
  });
});
