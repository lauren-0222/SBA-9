import { type FilterOptions } from '../../types';

type Props = { value: FilterOptions; onChange: (v: FilterOptions) => void };

export default function TaskFilter({ value, onChange }: Props) {
  const set = (patch: Partial<FilterOptions>) => onChange({ ...value, ...patch });

  return (
    <div className="flex gap-2 flex-wrap items-center">
      <input
        placeholder="Search"
        value={value.q}
        onChange={e=>set({ q: e.target.value })}
        className="border p-2 rounded"
      />
      <select value={value.status} onChange={e=>set({ status: e.target.value as any })} className="border p-2 rounded">
        <option value="all">All</option><option value="todo">Todo</option><option value="done">Done</option>
      </select>
      <select value={value.priority} onChange={e=>set({ priority: e.target.value as any })} className="border p-2 rounded">
        <option value="all">Any priority</option><option value="low">Low</option><option value="med">Med</option><option value="high">High</option>
      </select>
      <select value={value.sort} onChange={e=>set({ sort: e.target.value as any })} className="border p-2 rounded">
        <option value="createdDesc">Newest</option>
        <option value="createdAsc">Oldest</option>
        <option value="titleAsc">A → Z</option>
        <option value="dueAsc">Due soon</option>
        <option value="priorityDesc">High priority first</option>
      </select>
      <span className="text-sm opacity-70">
        Filters: {value.status}/{value.priority}{value.q ? `, “${value.q}”` : ''}
      </span>
    </div>
  );
}