import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-plant-growth',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatSelectModule, MatOptionModule, MatProgressBarModule, MatChipsModule, MatButtonModule, MatTooltipModule, MatMenuModule],
  templateUrl: './plant-growth.component.html',
  styleUrl: './plant-growth.component.scss'
})
export class PlantGrowthComponent {
  todo = input.required<Todo>();
  mode = input<'compact' | 'full'>('compact');
  progressChange = output<number>();
  statusChange = output<string>();
  deleteClick = output<void>();
  detailClick = output<void>();

  getStage(progress: number): number {
    if (progress === 0) return 0;
    if (progress < 25) return 1;
    if (progress < 50) return 2;
    if (progress < 75) return 3;
    if (progress < 100) return 4;
    return 5; // 100% - fully grown tree
  }

  getProgressOptions(): number[] {
    return [0, 25, 50, 75, 100];
  }

  onProgressChange(progress: number): void {
    this.progressChange.emit(progress);
    
    // Auto-update status based on progress
    let newStatus = 'todo';
    if (progress > 0 && progress < 100) {
      newStatus = 'in-progress';
    } else if (progress === 100) {
      newStatus = 'done';
    }
    this.statusChange.emit(newStatus);
  }

  onStatusChange(status: string): void {
    // If trying to move to done, force progress to 100
    if (status === 'done' && this.todo().progress < 100) {
      this.progressChange.emit(100);
    }
    // If moving to todo, reset progress to 0
    if (status === 'todo') {
      this.progressChange.emit(0);
    }
    this.statusChange.emit(status);
  }

  onInProgressWithProgress(progress: number): void {
    this.progressChange.emit(progress);
    this.statusChange.emit('in-progress');
  }

  onDelete(): void {
    this.deleteClick.emit();
  }

  onDetail(): void {
    this.detailClick.emit();
  }

  getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
      low: '#81c784',
      medium: '#ffb74d',
      high: '#e57373'
    };
    return colors[priority] || '#999';
  }

  getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      low: 'Thấp',
      medium: 'Trung bình',
      high: 'Cao'
    };
    return labels[priority] || priority;
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      todo: 'Todo',
      'in-progress': 'Đang làm',
      done: 'Hoàn thành'
    };
    return labels[status] || status;
  }
}
