import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TodoItem from '@todo/view/TodoItem.jsx';

const todo = { id: 'abc', text: 'Полить цветы', completed: false };

const setup = (props = {}) => {
  const onToggle = vi.fn();
  const onDelete = vi.fn();
  render(<TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} {...props} />);
  return { onToggle, onDelete };
};

describe('TodoItem', () => {
  it('вызывает onDelete с id задачи', () => {
    const { onDelete, onToggle } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith('abc');
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('вызывает onToggle с id при клике по чекбоксу', () => {
    const { onToggle } = setup();
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('abc');
  });

  it('отмечает выполненную задачу', () => {
    setup({ todo: { ...todo, completed: true } });
    expect(screen.getByRole('checkbox').checked).toBe(true);
    expect(screen.getByRole('listitem').classList.contains('completed')).toBe(true);
  });
});
