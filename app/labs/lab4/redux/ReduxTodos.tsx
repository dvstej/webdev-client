
"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addTodo,
  deleteTodo,
  updateTodo,
  type ReduxTodo,
} from "./todosReducer";

import type { RootState } from "./store";

import ReduxTodoForm from "./ReduxTodoForm";
import ReduxTodoItem from "./ReduxTodoItem";

export default function ReduxTodos() {
  const { todos } = useSelector(
    (state: RootState) => state.todosReducer
  );

  const dispatch = useDispatch();

  const [title, setTitle] = useState("Learn Mongo");
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!title.trim()) return;

    if (editingId !== null) {
      dispatch(
        updateTodo({
          id: editingId,
          title: title.trim(),
        })
      );

      setEditingId(null);
    } else {
      dispatch(addTodo(title.trim()));
    }

    setTitle("Learn Mongo");
  };

  const handleEdit = (todo: ReduxTodo) => {
    setTitle(todo.title);
    setEditingId(todo.id);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteTodo(id));

    if (editingId === id) {
      setEditingId(null);
      setTitle("Learn Mongo");
    }
  };

  return (
    <div id="wd-redux-todos">
      <h3>Redux Todo List</h3>

      {/* On Your Own - Separate Form */}
      <ReduxTodoForm
        title={title}
        setTitle={setTitle}
        editingId={editingId}
        handleSave={handleSave}
      />

      {/* On Your Own - Separate Items */}
      <ul className="m-0 max-w-lg list-none p-0">
        {todos.map((todo) => (
          <ReduxTodoItem
            key={todo.id}
            todo={todo}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
