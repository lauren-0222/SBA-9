import { useState } from 'react';
import type { Priority } from '../../types';

type Props = { onAdd: (title: string, priority: Priority, due?: string) => void };

export default function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('med');
  const [due, setDue] = useState<string>('');
  const valid = title.trim().length > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onAdd(title, priority, due || undefined);
    setTitle(''); setPriority('med'); setDue('');
  };

  return (
    <form onSubmit={submit} className="flex gap-2 items-center flex-wrap">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New task…" className="border p-2 rounded grow min-w-48"/>
      <select value={priority} onChange={e=>setPriority(e.target.value as Priority)} className="border p-2 rounded">
        <option value="low">Low</option><option value="med">Med</option><option value="high">High</option>
      </select>
      <input type="date" value={due} onChange={e=>setDue(e.target.value)} className="border p-2 rounded"/>
      <button disabled={!valid} className="border p-2 rounded">{valid ? 'Add' : 'Title required'}</button>
    </form>
  );
}