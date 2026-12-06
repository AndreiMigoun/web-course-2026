import { beforeEach, describe, expect, it } from 'vitest';
import { createLocalStorageStorage } from '@todo/model/todoStorage.js';

const todo = { id: '1', text: 'Тест', completed: false, createdAt: 1 };

describe('createLocalStorageStorage', () => {
  beforeEach(() => localStorage.clear());

  it('возвращает пустой массив, если ничего не сохранено', () => {
    expect(createLocalStorageStorage().load()).toEqual([]);
  });

  it('сохраняет и загружает задачи', () => {
    const storage = createLocalStorageStorage();
    storage.save([todo]);
    expect(storage.load()).toEqual([todo]);
  });
});
