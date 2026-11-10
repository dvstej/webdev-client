
"use client";

import { useState } from "react";
import { useTodosContext } from "./todosContext";

export default function ReactContextTodoList() {
  const { todos, addTodo, updateTodo, deleteTodo } =
    useTodosContext();

  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const handleAdd = () => {
    if (!newTitle.trim()) return;

    addTodo(newTitle);
    setNewTitle("");
  };

  const handleEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditTitle(title);
  };

  const handleSave = (id: string) => {
    if (!editTitle.trim()) return;

    updateTodo(id, editTitle.trim());
    setEditingId(null);
    setEditTitle("");
  };

  return (
    <div id="wd-context-todo-list" className="mt-4">
      <h2>React Context Todo List</h2>

      {/* On Your Own */}
      <h3>On Your Own</h3>

      <div className="mb-3 flex gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter a new todo"
          id="wd-context-todo-input"
          className="rounded border border-neutral-300 px-3 py-1.5"
        />

        <button
          type="button"
          onClick={handleAdd}
          id="wd-context-todo-add"
          className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
        >
          Add Todo
        </button>
      </div>

      <ul className="max-w-lg">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mb-2 flex items-center gap-2 rounded border border-neutral-200 p-2"
          >
            {editingId === todo.id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1"
              />
            ) : (
              <span className="min-w-0 flex-1">
                {todo.title}
              </span>
            )}

            {editingId === todo.id ? (
              <button
                type="button"
                onClick={() => handleSave(todo.id)}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              >
                Save
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleEdit(todo.id, todo.title)}
                className="rounded bg-yellow-500 px-3 py-1.5 text-sm font-medium text-white"
              >
                Edit
              </button>
            )}

            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* With AI */}
      <h3>With AI</h3>
      <p className="text-sm text-neutral-600">
        React Context Todo List with Add, Edit,
        Save, and Delete functionality.
      </p>

      <hr />
    </div>
  );
}
