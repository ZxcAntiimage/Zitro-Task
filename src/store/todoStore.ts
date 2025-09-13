import { atom } from 'jotai';

export interface Todo {
  id: string;
  title: string;
  content: string;
  completed: boolean;
  backgroundColor: string;
  titleColor: string;
  createdAt: Date;
}

export const todosAtom = atom<Todo[]>([]);

export const filterAtom = atom<'all' | 'active' | 'completed'>('all');

export const editingTodoAtom = atom<Todo | null>(null);

export const viewingTodoAtom = atom<Todo | null>(null);

export const addTodoAtom = atom(
  null,
  (get, set, todo: Omit<Todo, 'id' | 'createdAt'>) => {
    const newTodo: Todo = {
      ...todo,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    set(todosAtom, [...get(todosAtom), newTodo]);
  }
);

export const updateTodoAtom = atom(
  null,
  (get, set, updatedTodo: Todo) => {
    const todos = get(todosAtom);
    set(todosAtom, todos.map(todo => 
      todo.id === updatedTodo.id ? updatedTodo : todo
    ));
  }
);

export const deleteTodoAtom = atom(
  null,
  (get, set, id: string) => {
    const todos = get(todosAtom);
    set(todosAtom, todos.filter(todo => todo.id !== id));
  }
);

export const toggleTodoAtom = atom(
  null,
  (get, set, id: string) => {
    const todos = get(todosAtom);
    set(todosAtom, todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }
);

export const filteredTodosAtom = atom((get) => {
  const todos = get(todosAtom);
  const filter = get(filterAtom);
  
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
});