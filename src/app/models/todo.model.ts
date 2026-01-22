export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Todo {
  id: string;
  title: string;
  priority: Priority;
  duration: number; // in hours
  assignee: string;
  status: Status;
  dueDate: Date;
  description?: string;
  progress: number; // 0-100 percentage
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTodoDto {
  title: string;
  priority: Priority;
  duration: number;
  assignee: string;
  dueDate: Date;
  description?: string;
}
