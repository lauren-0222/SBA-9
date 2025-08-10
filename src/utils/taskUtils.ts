import type { Task, FilterOptions } from '../types';

const KEY = 'tasks:v1';

export const loadTasks = (): Task[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};

export const newTask = (title: string, priority: Task['priority'], due?: string): Task => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  status: 'todo',
  priority,
  createdAt: new Date().toISOString(),
  due: due || undefined,
});

export const filterAndSort = (tasks: Task[], f: FilterOptions) => {
  let out = tasks.filter(t =>
    t.title.toLowerCase().includes(f.q.toLowerCase()) &&
    (f.status === 'all' || t.status === f.status) &&
    (f.priority === 'all' || t.priority === f.priority)
  );
  const by = {
    createdDesc: (a: Task, b: Task) => b.createdAt.localeCompare(a.createdAt),
    createdAsc:  (a: Task, b: Task) => a.createdAt.localeCompare(b.createdAt),
    titleAsc:    (a: Task, b: Task) => a.title.localeCompare(b.title),
    dueAsc:      (a: Task, b: Task) => (a.due || '').localeCompare(b.due || ''),
    priorityDesc:(a: Task, b: Task) => ['low','med','high'].indexOf(b.priority) - ['low','med','high'].indexOf(a.priority),
  }[f.sort];
  return out.sort(by);
};

export const fmt = (iso?: string) => iso ? new Date(iso).toLocaleDateString() : '';