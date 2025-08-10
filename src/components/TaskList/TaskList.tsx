import TaskItem from './TaskItem';
import type { Task } from '../../types';

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  if (!tasks.length) return <p className="opacity-70">No tasks match your filters.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}