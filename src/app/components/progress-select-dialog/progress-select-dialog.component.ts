import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-progress-select-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './progress-select-dialog.component.html',
  styleUrl: './progress-select-dialog.component.scss'
})
export class ProgressSelectDialogComponent {
  private dialogRef = inject(MatDialogRef<ProgressSelectDialogComponent>);
  data = inject(MAT_DIALOG_DATA);

  progressOptions = [
    { value: 25, label: '25%', icon: '▓░░░' },
    { value: 50, label: '50%', icon: '▓▓░░' },
    { value: 75, label: '75%', icon: '▓▓▓░' }
  ];

  selectProgress(progress: number): void {
    this.dialogRef.close(progress);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
