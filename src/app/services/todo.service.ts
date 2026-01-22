import { Injectable, signal, effect } from '@angular/core';
import { Todo, CreateTodoDto, Status } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private readonly STORAGE_KEY = 'todos';
  private todos = signal<Todo[]>([]);

  todoList = this.todos.asReadonly();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsedTodos = JSON.parse(stored);
        const todos = parsedTodos.map((todo: any) => ({
          ...todo,
          dueDate: new Date(todo.dueDate),
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt)
        }));
        this.todos.set(todos);
      }
    } catch (error) {
      console.error('Error loading todos from storage:', error);
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.todos()));
    } catch (error) {
      console.error('Error saving todos to storage:', error);
    }
  }

  createTodo(dto: CreateTodoDto): Todo {
    const newTodo: Todo = {
      id: Date.now().toString(),
      ...dto,
      status: 'todo',
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.todos.update(todos => [...todos, newTodo]);
    this.saveToStorage();
    return newTodo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | null {
    let updated: Todo | null = null;
    this.todos.update(todos =>
      todos.map(todo => {
        if (todo.id === id) {
          updated = {
            ...todo,
            ...updates,
            updatedAt: new Date()
          };
          return updated;
        }
        return todo;
      })
    );
    if (updated) {
      this.saveToStorage();
    }
    return updated;
  }

  deleteTodo(id: string): boolean {
    const initialLength = this.todos().length;
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
    const deleted = this.todos().length < initialLength;
    if (deleted) {
      this.saveToStorage();
    }
    return deleted;
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos().find(todo => todo.id === id);
  }

  updateTodoStatus(id: string, status: Status): Todo | null {
    return this.updateTodo(id, { status });
  }

  updateTodoProgress(id: string, progress: number): Todo | null {
    const clamped = Math.max(0, Math.min(100, progress));
    return this.updateTodo(id, { progress: clamped });
  }

  getTodosByStatus(status: Status): Todo[] {
    return this.todos().filter(todo => todo.status === status);
  }

  searchTodos(query: string): Todo[] {
    const lowerQuery = query.toLowerCase();
    return this.todos().filter(todo =>
      todo.title.toLowerCase().includes(lowerQuery) ||
      todo.description?.toLowerCase().includes(lowerQuery) ||
      todo.assignee.toLowerCase().includes(lowerQuery)
    );
  }

  clearAll(): void {
    this.todos.set([]);
    this.saveToStorage();
  }
}
