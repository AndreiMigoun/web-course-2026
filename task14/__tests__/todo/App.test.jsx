import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '@todo/App.jsx';
import { DependencyProvider } from '@todo/di/DependencyContext.jsx';
import { TodoModel } from '@todo/model/todoModel.js';
import { filters } from '@todo/model/filters.js';
import { sorts } from '@todo/model/sorts.js';
import { createMemoryStorage } from '@todo/model/todoStorage.js';

function renderApp(initial = []) {
  let counter = 0;
  const todoStorage = createMemoryStorage(initial);
  const todoModel = new TodoModel({
    generateId: () => `id-${++counter}`,
    now: () => 1000 + counter,
    filters,
    sorts,
  });
  render(
    <DependencyProvider dependencies={{ todoModel, todoStorage }}>
      <App />
    </DependencyProvider>
  );
  return { todoStorage };
}

const initial = [
  { id: 'a', text: 'Бег', completed: false, createdAt: 1 },
  { id: 'b', text: 'Алгебра', completed: true, createdAt: 2 },
];
const texts = () =>
  screen.queryAllByRole('listitem').map((li) => li.querySelector('.todo-text').textContent);

describe('App (интеграция)', () => {
  it('добавляет задачу, обновляет счётчик и сохраняет её', () => {
    const { todoStorage } = renderApp();

    fireEvent.change(screen.getByPlaceholderText('Что нужно сделать?'), {
      target: { value: 'Новая задача' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(texts()).toEqual(['Новая задача']);
    expect(screen.getByText('Осталось: 1, Выполнено: 0')).toBeTruthy();
    expect(todoStorage.load()).toHaveLength(1);
  });

  it('фильтрует и сортирует список', () => {
    renderApp(initial);
    expect(texts()).toEqual(['Бег', 'Алгебра']);

    fireEvent.change(screen.getByRole('combobox', { name: /Сортировка/ }), {
      target: { value: 'alpha-asc' },
    });
    expect(texts()).toEqual(['Алгебра', 'Бег']);

    fireEvent.click(screen.getByRole('button', { name: 'Активные' }));
    expect(texts()).toEqual(['Бег']);
  });

  it('переключает статус и удаляет задачу', () => {
    const { todoStorage } = renderApp([initial[0]]);

    fireEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByText('Осталось: 0, Выполнено: 1')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(texts()).toEqual([]);
    expect(todoStorage.load()).toEqual([]);
  });
});
