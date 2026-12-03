
"use client";

import { useState } from "react";

export default function WorkingWithRemoteArrays() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";
  const API = `${HTTP_SERVER}/lab5/todos`;

  const [todo, setTodo] = useState({
    id: "1",
    title: "NodeJS Assignment",
    completed: false,
    description: "Create a NodeJS server with ExpressJS",
  });

  const buttonStyle =
    "rounded bg-blue-600 px-3 py-1.5 text-sm text-white inline-block";

  const inputStyle = "border rounded p-2";

  return (
    <div id="wd-lab5-remote-arrays" className="space-y-4">
      <h3>Working with Arrays</h3>

      <div>
        <h4>Retrieving Arrays</h4>
        <a
          id="wd-retrieve-todos"
          href={API}
          className={buttonStyle}
        >
          Get Todos
        </a>
      </div>

      <div>
        <h4>Retrieving an Item from an Array by ID</h4>
        <div className="flex items-center gap-2">
          <a
            id="wd-retrieve-todo-by-id"
            href={`${API}/${todo.id}`}
            className={buttonStyle}
          >
            Get Todo by ID
          </a>
          <input
            id="wd-todo-id"
            type="number"
            value={todo.id}
            onChange={(e) =>
              setTodo({ ...todo, id: e.target.value })
            }
            className={inputStyle}
          />
        </div>
      </div>

      <div>
        <h4>Filtering Array Items</h4>
        <a
          id="wd-retrieve-completed-todos"
          href={`${API}?completed=true`}
          className={buttonStyle}
        >
          Get Completed Todos
        </a>
      </div>

      <div>
        <h4>Creating New Items in an Array</h4>
        <a
          id="wd-create-todo"
          href={`${API}/create`}
          className={buttonStyle}
        >
          Create Todo
        </a>
      </div>

      <div>
        <h4>Removing from an Array</h4>
        <a
          id="wd-remove-todo"
          href={`${API}/${todo.id}/delete`}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white inline-block"
        >
          Remove Todo with ID = {todo.id}
        </a>
      </div>

      <div className="space-y-2">
        <h4>Updating an Item in an Array</h4>

        <div className="flex flex-wrap items-center gap-2">
          <a
            id="wd-update-todo-title"
            href={`${API}/${todo.id}/title/${encodeURIComponent(todo.title)}`}
            className={buttonStyle}
          >
            Update Todo
          </a>
          <input
            id="wd-todo-title"
            value={todo.title}
            onChange={(e) =>
              setTodo({ ...todo, title: e.target.value })
            }
            className={inputStyle}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            id="wd-update-todo-completed"
            href={`${API}/${todo.id}/completed/${todo.completed}`}
            className={buttonStyle}
          >
            Complete Todo ID = {todo.id}
          </a>
          <input
            id="wd-todo-completed"
            type="checkbox"
            checked={todo.completed}
            onChange={(e) =>
              setTodo({ ...todo, completed: e.target.checked })
            }
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            id="wd-update-todo-description"
            href={`${API}/${todo.id}/description/${encodeURIComponent(todo.description)}`}
            className={buttonStyle}
          >
            Describe Todo ID = {todo.id}
          </a>
          <input
            id="wd-todo-description"
            value={todo.description}
            onChange={(e) =>
              setTodo({ ...todo, description: e.target.value })
            }
            className={inputStyle}
          />
        </div>
      </div>
    </div>
  );
}
