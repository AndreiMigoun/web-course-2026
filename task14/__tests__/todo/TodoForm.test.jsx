import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TodoForm from '@todo/view/TodoForm.jsx';

const getInput = () => screen.getByPlaceholderText('Что нужно сделать?');
const type = (value) => fireEvent.change(getInput(), { target: { value } });
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));

describe('TodoForm', () => {
  it('содержит поле ввода и кнопку «Добавить»', () => {
    render(<TodoForm onAdd={vi.fn()} />);
    expect(getInput()).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeTruthy();
  });

  it('передаёт текст и статус в onAdd и очищает поле', () => {
    const onAdd = vi.fn(() => ({ ok: true }));
    render(<TodoForm onAdd={onAdd} />);

    type('Купить хлеб');
    submit();

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false);
    expect(getInput().value).toBe('');
  });

  it('передаёт true, если выбран тип «Выполненная»', () => {
    const onAdd = vi.fn(() => ({ ok: true }));
    render(<TodoForm onAdd={onAdd} />);

    type('Сделано');
    fireEvent.change(screen.getByRole('combobox', { name: 'Тип задачи' }), {
      target: { value: 'completed' },
    });
    submit();

    expect(onAdd).toHaveBeenCalledWith('Сделано', true);
  });

  it('показывает ошибку, сохраняет ввод и убирает ошибку при наборе', () => {
    const onAdd = vi.fn(() => ({ ok: false, error: 'Введите текст задачи!' }));
    render(<TodoForm onAdd={onAdd} />);

    type('   ');
    submit();
    expect(screen.getByText('Введите текст задачи!')).toBeTruthy();
    expect(getInput().value).toBe('   ');

    type('а');
    expect(screen.queryByText('Введите текст задачи!')).toBeNull();
  });
});
