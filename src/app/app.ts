import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { KanbanBoardComponent } from './components/kanban-board/kanban-board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatTabsModule,
    MatToolbarModule,
    TodoFormComponent,
    KanbanBoardComponent
  ],
  template: `
    <mat-toolbar color="primary" class="main-toolbar">
      <span class="toolbar-title">
        <mat-icon>task_alt</mat-icon>
        Kanban Todo List
      </span>
    </mat-toolbar>

    <div class="main-container">
      <mat-tab-group animationDuration="300" class="content-tabs">
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon class="tab-icon">add_circle</mat-icon>
            <span>Tạo Công Việc Mới</span>
          </ng-template>
          <app-todo-form></app-todo-form>
        </mat-tab>
        
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon class="tab-icon">dashboard</mat-icon>
            <span>Kanban Board</span>
          </ng-template>
          <app-kanban-board></app-kanban-board>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .main-toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);

      .toolbar-title {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 20px;
        font-weight: 500;
        letter-spacing: 0.3px;
      }
    }

    .main-container {
      min-height: calc(100vh - 64px);
      background-color: #fafafa;
    }

    .content-tabs ::ng-deep {
      .mat-mdc-tab-list {
        border-bottom: 1px solid #e0e0e0;
        background-color: white;
      }

      .tab-icon {
        margin-right: 8px;
      }

      .mat-mdc-tab-header {
        background-color: white;
      }
    }

    ::ng-deep {
      .mdc-tab {
        min-width: 160px !important;
      }
    }
  `]
})
export class App {
  protected readonly title = signal('angular-binding-2way');
}
