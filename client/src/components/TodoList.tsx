import { Todo } from "@types/todo";

type Props = {
  items: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
};

export default function TodoList({ items, onToggle, onRemove, onUpdateText }: Props) {
  if (!items.length) {
    return <p className="muted">No todos yet.</p>;
  }

  return (
    <ul className="list">
      {items.map((todo) => (
        <li key={todo.id} className="todo">
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => onToggle(todo.id)}
          />
          <span
            style={{
              textDecoration: todo.done ? "line-through" : "none",
              flex: 1,
            }}
          >
            {todo.text}
          </span>
          <button
            className="icon"
            onClick={() => {
              const newText = prompt("Edit todo:", todo.text);
              if (newText !== null && newText.trim() !== "") {
                onUpdateText(todo.id, newText.trim());
              }
            }}
          >
            ✎
          </button>
          <button className="icon danger" onClick={() => onRemove(todo.id)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
