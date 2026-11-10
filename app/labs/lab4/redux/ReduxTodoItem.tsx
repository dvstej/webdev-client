
"use client";

import type { ReduxTodo } from "./todosReducer";

type ReduxTodoItemProps = {
  todo: ReduxTodo;
  onEdit: (todo: ReduxTodo) => void;
  onDelete: (id: string) => void;
};

export default function ReduxTodoItem({
  todo,
  onEdit,
  onDelete,
}: ReduxTodoItemProps) {
  return (
    <li
      id={`wd-redux-todo-${todo.id}`}
      className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1"
    >
      <span>{todo.title}</span>

      <span className="flex gap-2">
        <button
          type="button"
          onClick={() => onEdit(todo)}
          className="rounded bg-yellow-400 px-2 py-0.5 text-sm"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="rounded bg-red-600 px-2 py-0.5 text-sm text-white"
        >
          Delete
        </button>
      </span>
    </li>
  );
}
