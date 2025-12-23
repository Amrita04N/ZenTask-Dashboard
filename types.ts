
export enum TaskStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed'
}

export enum TaskFilter {
  ALL = 'All',
  PENDING = 'Pending',
  COMPLETED = 'Completed'
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
}

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filter: TaskFilter;
  searchQuery: string;
}
