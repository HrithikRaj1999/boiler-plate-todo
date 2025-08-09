type Props = {
  total: number;
  active: number;
  completed: number;
};

export default function Stats({ total, active, completed }: Props) {
  return (
    <div className="muted">
      Total: {total} · Active: {active} · Completed: {completed}
    </div>
  );
}
