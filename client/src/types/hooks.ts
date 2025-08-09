import type { Filter, Todo } from "./todo";

export interface UseTodosResult {
  loading: boolean;
  error?: string | null;
  items: Todo[];
  filter: Filter;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  add: (text: string) => Promise<void>;
  toggle: (id: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  updateText: (id: string, text: string) => Promise<void>;
  setFilter: (filter: Filter) => void;
}
