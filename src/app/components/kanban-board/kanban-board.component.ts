import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CdkDropList, CdkDrag, copyArrayItem, CdkDragDrop } from '@angular/cdk/drag-drop';
import { TodoService } from '../../services/todo.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { ProgressSelectDialogComponent } from '../progress-select-dialog/progress-select-dialog.component';
import { Status, Todo } from '../../models/todo.model';
import { PlantGrowthComponent } from '../plant-growth/plant-growth.component';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatChipsModule,
    CdkDropList,
    CdkDrag,
    PlantGrowthComponent
  ],
  templateUrl: './kanban-board.component.html',
  styleUrl: './kanban-board.component.scss'
})
export class KanbanBoardComponent {
  private todoService = inject(TodoService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  searchQuery = '';
  priorityFilter = '';
  filteredTodos: Todo[] = [];

  get todos() {
    return this.todoService.todoList();
  }

  getTodosByStatus(status: Status): Todo[] {
    let result = this.todos.filter(todo => todo.status === status);

    if (this.searchQuery) {
      result = result.filter(todo =>
        todo.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        todo.assignee.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }

    if (this.priorityFilter) {
      result = result.filter(todo => todo.priority === this.priorityFilter);
    }

    return result;
  }

  onSearch(): void {
    // Trigger change detection
  }

  onFilterChange(): void {
    // Trigger change detection
  }

  onDragDropped(event: CdkDragDrop<Todo[]>, targetStatus: Status): void {
    // If dragging from one list to another (not reordering)
    if (event.previousContainer !== event.container) {
      const todo = event.previousContainer.data[event.previousIndex];

      // If dropping into "In Progress" column, show progress selection dialog
      if (targetStatus === 'in-progress') {
        const dialogRef = this.dialog.open(ProgressSelectDialogComponent, {
          width: '350px',
          data: { currentProgress: todo.progress || 0 }
        });

        dialogRef.afterClosed().subscribe((selectedProgress: number | undefined) => {
          if (selectedProgress !== undefined) {
            this.todoService.updateTodoProgress(todo.id, selectedProgress);
            this.todoService.updateTodoStatus(todo.id, 'in-progress');
            this.snackBar.open(`✓ Cập nhật thành "Đang Làm" (${selectedProgress}%)!`, 'Đóng', { duration: 2000 });
          }
        });
      } else {
        // For other columns, apply standard logic
        this.onStatusChange(todo.id, targetStatus);
      }
    }
  }

  onProgressChange(id: string, progress: number): void {
    this.todoService.updateTodoProgress(id, progress);
  }

  onStatusChange(id: string, status: string): void {
    const todo = this.todoService.getTodoById(id);
    
    // If moving to todo, reset progress to 0
    if (status === 'todo') {
      this.todoService.updateTodoProgress(id, 0);
    }
    // If moving to done, force progress to 100
    if (status === 'done' && (todo?.progress || 0) < 100) {
      this.todoService.updateTodoProgress(id, 100);
    }
    
    this.todoService.updateTodoStatus(id, status as Status);
    this.snackBar.open('✓ Cập nhật trạng thái thành công!', 'Đóng', { duration: 2000 });
  }

  onDetailTodo(todo: Todo): void {
    // Open full view modal/dialog later
    console.log('Detail clicked for:', todo.title);
  }

  onDeleteTodo(todo: Todo): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Xoá Công Việc',
        message: `Bạn có chắc muốn xoá "${todo.title}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.todoService.deleteTodo(todo.id);
        this.snackBar.open('✓ Xoá công việc thành công!', 'Đóng', { duration: 2000 });
      }
    });
  }
}
