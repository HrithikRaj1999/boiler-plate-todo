import { Filter } from "@types/todo";

type Props = {
  value: Filter;
  onChange: (filter: Filter) => void;
};

export default function Filters({ value, onChange }: Props) {
  const FilterButton = ({ f, label }: { f: Filter; label: string }) => (
    <button
      className={`chip ${value === f ? "active" : ""}`}
      onClick={() => onChange(f)}
      type="button"
    >
      {label}
    </button>
  );

  return (
    <div className="row">
      <FilterButton f="all" label="All" />
      <FilterButton f="active" label="Active" />
      <FilterButton f="completed" label="Completed" />
    </div>
  );
}
