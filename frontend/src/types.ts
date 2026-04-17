export type TaskStatus = 'ToDo' | 'InProgress' | 'Done';

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  createdAt: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  dueDate?: string;
}
