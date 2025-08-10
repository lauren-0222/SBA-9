import type { Task } from '../../types';
import { fmt } from '../../utils/taskUtils';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between border p-2 rounded">
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={task.status === 'done'} onChange={()=>onToggle(task.id)} />
        <span className={task.status==='done' ? 'line-through opacity-60' : ''}>{task.title}</span>
        <span className="text-xs px-2 py-0.5 rounded border">{task.priority}</span>
        {task.due && <span className="text-xs opacity-70">Due {fmt(task.due)}</span>}
      </div>
      <button onClick={()=>onDelete(task.id)} className="text-sm border px-2 py-1 rounded">Delete</button>
    </li>
  );
}
