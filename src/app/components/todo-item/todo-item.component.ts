import { Component, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Todo, Status } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTooltipModule
  ],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent {
  private todoService = inject(TodoService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  todo = input.required<Todo>();

  getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      low: 'Thấp',
      medium: 'Trung bình',
      high: 'Cao'
    };
    return labels[priority] || priority;
  }

  getPriorityIcon(priority: string): string {
    const icons: { [key: string]: string } = {
      low: 'trending_down',
      medium: 'trending_flat',
      high: 'trending_up'
    };
    return icons[priority] || 'priority_high';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      todo: 'Todo',
      'in-progress': 'Đang làm',
      done: 'Hoàn thành'
    };
    return labels[status] || status;
  }

  onStatusChange(status: Status): void {
    this.todoService.updateTodoStatus(this.todo().id, status);
    this.snackBar.open('✓ Cập nhật trạng thái thành công!', 'Đóng', { duration: 2000 });
  }

  onDelete(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Xoá Todo',
        message: `Bạn có chắc muốn xoá "${this.todo().title}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.todoService.deleteTodo(this.todo().id);
        this.snackBar.open('✓ Xoá todo thành công!', 'Đóng', { duration: 2000 });
      }
    });
  }
}
