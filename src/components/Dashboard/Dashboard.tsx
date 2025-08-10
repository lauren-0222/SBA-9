import { useEffect, useMemo, useRef, useState } from 'react';
import type { FilterOptions, Task } from '../../types';
import TaskForm from '../TaskForm/TaskForm';
import TaskFilter from '../TaskFilter/TaskFilter';
import TaskList from '../TaskList/TaskList';
import { filterAndSort, loadTasks, newTask, saveTasks } from '../../utils/taskUtils';

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [filter, setFilter] = useState<FilterOptions>({
    q: '', status: 'all', priority: 'all', sort: 'createdDesc'
  });
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => saveTasks(tasks), [tasks]);

  const view = useMemo(() => filterAndSort(tasks, filter), [tasks, filter]);
  const done = tasks.filter(t => t.status === 'done').length;

  const add = (title: string, priority: Task['priority'], due?: string) =>
    setTasks(ts => [newTask(title, priority, due), ...ts]);

  const toggle = (id: string) =>
    setTasks(ts => ts.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));

  const del = (id: string) => setTasks(ts => ts.filter(t => t.id !== id));

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: 'tasks.json' });
    a.click(); URL.revokeObjectURL(url);
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data)) setTasks(data);
    } catch { alert('Invalid JSON'); }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="text-left space-y-4">
      <h2 className="text-2xl font-bold">Task Dashboard</h2>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="border rounded p-2">Total: {tasks.length}</div>
        <div className="border rounded p-2">Done: {done}</div>
        <div className="border rounded p-2">Open: {tasks.length - done}</div>
      </div>

      <TaskForm onAdd={add} />
      <TaskFilter value={filter} onChange={setFilter} />
      <TaskList tasks={view} onToggle={toggle} onDelete={del} />

      <div className="flex gap-2 items-center">
        <button className="border p-2 rounded" onClick={exportJson}>Export</button>
        <input ref={fileRef} type="file" accept="application/json" onChange={e=>importJson(e.target.files?.[0] || undefined)} />
      </div>
    </div>
  );
}