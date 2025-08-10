export type Status = 'todo' | 'done';
export type Priority = 'low' | 'med' | 'high';

export interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
  createdAt: string; // ISO string
  due?: string;      // ISO string
}

export interface FilterOptions {
  q: string;                // search text
  status: 'all' | Status;
  priority: 'all' | Priority;
  sort: 'createdDesc' | 'createdAsc' | 'titleAsc' | 'dueAsc' | 'priorityDesc';
}