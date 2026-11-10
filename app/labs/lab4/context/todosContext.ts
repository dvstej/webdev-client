
import {
  createContext,
  createElement,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type Todo = {
  id: string;
  title: string;
};

type TodosContextType = {
  todos: Todo[];
  addTodo: (title: string) => void;
  updateTodo: (id: string, title: string) => void;
  deleteTodo: (id: string) => void;
};

const TodosContext = createContext<TodosContextType | null>(null);

export function TodosProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", title: "Learn React Context" },
    { id: "2", title: "Practice useState" },
    { id: "3", title: "Complete Lab 4" },
  ]);

  const addTodo = (title: string) => {
    if (!title.trim()) return;

    setTodos((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
      },
    ]);
  };

  const updateTodo = (id: string, title: string) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, title } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((current) =>
      current.filter((todo) => todo.id !== id)
    );
  };

  return createElement(
    TodosContext.Provider,
    {
      value: {
        todos,
        addTodo,
        updateTodo,
        deleteTodo,
      },
    },
    children
  );
}

export function useTodosContext() {
  const context = useContext(TodosContext);

  if (!context) {
    throw new Error(
      "useTodosContext must be used inside TodosProvider"
    );
  }

  return context;
}
