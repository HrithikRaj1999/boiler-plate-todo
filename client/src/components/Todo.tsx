import { useTodos } from "@hooks/useTodos";
import AddTodo from "./AddTodo";
import Filters from "./Filters";
import TodoList from "./TodoList";
import Stats from "./Stats";

export default function Todo() {
  const {
    loading,
    items,
    filter,
    stats,
    add,
    toggle,
    remove,
    clearCompleted,
    updateText,
    setFilter,
  } = useTodos();

  if (loading)
    return (
      <div className="wrap">
        <p>Loading…</p>
      </div>
    );

  return (
    <div className="wrap">
      <h1>React Todo</h1>

      <AddTodo onAdd={add} />
      <Filters value={filter} onChange={setFilter} />
      <TodoList
        items={items}
        onToggle={toggle}
        onRemove={remove}
        onUpdateText={updateText}
      />

      <div className="row space">
        <Stats
          total={stats.total}
          active={stats.active}
          completed={stats.completed}
        />
        <button className="btn danger" onClick={clearCompleted}>
          Clear completed
        </button>
      </div>
    </div>
  );
}
