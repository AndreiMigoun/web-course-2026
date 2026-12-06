import { beforeEach, describe, expect, it } from 'vitest';
import { TodoModel } from '@todo/model/todoModel.js';
import { filters } from '@todo/model/filters.js';
import { sorts } from '@todo/model/sorts.js';

const todos = [
  { id: '1', text: 'Вымыть посуду', completed: false, createdAt: 200 },
  { id: '2', text: 'Алгебра: домашка', completed: true, createdAt: 300 },
  { id: '3', text: 'Купить хлеб', completed: false, createdAt: 100 },
];
const ids = (list) => list.map((t) => t.id);

let model;
beforeEach(() => {
  model = new TodoModel({
    generateId: () => 'new-id',
    now: () => 1000,
    filters,
    sorts,
  });
});

describe('TodoModel.filter', () => {
  it('"all" возвращает все задачи', () => {
    expect(ids(model.filter(todos, 'all'))).toEqual(['1', '2', '3']);
  });

  it('"active" возвращает только невыполненные', () => {
    expect(ids(model.filter(todos, 'active'))).toEqual(['1', '3']);
  });

  it('"completed" возвращает только выполненные', () => {
    expect(ids(model.filter(todos, 'completed'))).toEqual(['2']);
  });

  it('возвращает пустой массив, если совпадений нет', () => {
    const onlyActive = todos.filter((t) => !t.completed);
    expect(model.filter(onlyActive, 'completed')).toEqual([]);
  });

  it('бросает TypeError для неизвестного фильтра', () => {
    expect(() => model.filter(todos, 'unknown')).toThrow(TypeError);
  });
});

describe('TodoModel.sort', () => {
  it.each([
    ['date-asc', ['3', '1', '2']],
    ['date-desc', ['2', '1', '3']],
    ['alpha-asc', ['2', '1', '3']],
    ['alpha-desc', ['3', '1', '2']],
  ])('сортирует в режиме %s', (sortId, expected) => {
    expect(ids(model.sort(todos, sortId))).toEqual(expected);
  });

  it('не изменяет исходный массив', () => {
    model.sort(todos, 'date-asc');
    expect(ids(todos)).toEqual(['1', '2', '3']);
  });

  it('работает с пустым списком', () => {
    expect(model.sort([], 'alpha-asc')).toEqual([]);
  });

  it('бросает TypeError для неизвестной сортировки', () => {
    expect(() => model.sort(todos, 'unknown')).toThrow(TypeError);
  });
});

describe('TodoModel.validate', () => {
  it('принимает непустой текст', () => {
    expect(model.validate('Задача')).toEqual({ ok: true });
  });

  it.each(['', '   ', '\t\n'])('отклоняет пустой ввод %j', (text) => {
    expect(model.validate(text)).toEqual({ ok: false, error: 'Введите текст задачи!' });
  });
});

describe('TodoModel: изменение списка', () => {
  it('add добавляет задачу в конец и обрезает пробелы', () => {
    const result = model.add(todos, '  Новая  ');
    expect(result).toHaveLength(4);
    expect(result[3]).toEqual({ id: 'new-id', text: 'Новая', completed: false, createdAt: 1000 });
    expect(todos).toHaveLength(3);
  });

  it('add умеет создавать выполненную задачу', () => {
    expect(model.add([], 'Готово', true)[0].completed).toBe(true);
  });

  it('toggle меняет статус только нужной задачи', () => {
    const result = model.toggle(todos, '1');
    expect(result.map((t) => t.completed)).toEqual([true, true, false]);
    expect(todos[0].completed).toBe(false);
  });

  it('remove удаляет задачу по id', () => {
    expect(ids(model.remove(todos, '2'))).toEqual(['1', '3']);
  });

  it('remove с несуществующим id ничего не удаляет', () => {
    expect(model.remove(todos, '99')).toEqual(todos);
  });

  it('stats считает активные и выполненные задачи', () => {
    expect(model.stats(todos)).toEqual({ active: 2, completed: 1 });
    expect(model.stats([])).toEqual({ active: 0, completed: 0 });
  });
});
