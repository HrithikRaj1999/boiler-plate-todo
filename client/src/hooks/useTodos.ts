import { useCallback, useEffect, useMemo, useReducer } from "react";
import { todoApi } from "@services/todos";
import { Filter, Todo } from "@types";

type State = { items: Todo[]; filter: Filter; loading: boolean; error?: string | null };
type Action =
  | { type: "loading"; value: boolean }
  | { type: "error"; message: string | null }
  | { type: "set"; items: Todo[] }
  | { type: "add"; item: Todo }
  | { type: "toggle"; item: Todo }
  | { type: "remove"; id: string }
  | { type: "clearCompleted" }
  | { type: "updateText"; item: Todo }
  | { type: "filter"; filter: Filter };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "loading": return { ...state, loading: action.value };
    case "error": return { ...state, error: action.message };
    case "set": return { ...state, items: action.items };
    case "add": return { ...state, items: [action.item, ...state.items] };
    case "toggle":
      return { ...state, items: state.items.map(t => t.id === action.item.id ? action.item : t) };
    case "remove":
      return { ...state, items: state.items.filter(t => t.id !== action.id) };
    case "clearCompleted":
      return { ...state, items: state.items.filter(t => !t.done) };
    case "updateText":
      return { ...state, items: state.items.map(t => t.id === action.item.id ? action.item : t) };
    case "filter": return { ...state, filter: action.filter };
    default: return state;
  }
}

export function useTodos() {
  const [state, dispatch] = useReducer(reducer, { items: [], filter: "all", loading: true, error: null });

  // initial load
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        dispatch({ type: "loading", value: true });
        dispatch({ type: "error", message: null });
        const items = await todoApi.list();
        if (alive) dispatch({ type: "set", items });
      } catch (e: any) {
        if (alive) dispatch({ type: "error", message: e?.message ?? "Failed to load todos" });
      } finally {
        if (alive) dispatch({ type: "loading", value: false });
      }
    })();
    return () => { alive = false; };
  }, []);

  const add = useCallback(async (text: string) => {
    const item = await todoApi.create(text);
    dispatch({ type: "add", item });
  }, []);

  const toggle = useCallback(async (id: string) => {
    const item = await todoApi.toggle(id);
    dispatch({ type: "toggle", item });
  }, []);

  const remove = useCallback(async (id: string) => {
    await todoApi.remove(id);
    dispatch({ type: "remove", id });
  }, []);

  const clearCompleted = useCallback(async () => {
    await todoApi.clearCompleted();
    dispatch({ type: "clearCompleted" });
  }, []);

  const updateText = useCallback(async (id: string, text: string) => {
    const item = await todoApi.updateText(id, text);
    dispatch({ type: "updateText", item });
  }, []);

  const setFilter = useCallback((filter: Filter) => dispatch({ type: "filter", filter }), []);

  const items = state.items;
  const filtered = useMemo(() => {
    switch (state.filter) {
      case "active": return items.filter(t => !t.done);
      case "completed": return items.filter(t => t.done);
      default: return items;
    }
  }, [items, state.filter]);

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter(t => t.done).length;
    return { total, completed, active: total - completed };
  }, [items]);

  return {
    loading: state.loading,
    error: state.error,
    items: filtered,
    filter: state.filter,
    stats,
    add,
    toggle,
    remove,
    clearCompleted,
    updateText,
    setFilter,
  };
}
