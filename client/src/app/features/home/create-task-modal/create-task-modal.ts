import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task/task';
import { TaskType, TaskDifficulty } from '../../../shared/models/task.model';

@Component({
  selector: 'app-create-task-modal',
  imports: [FormsModule],
  templateUrl: './create-task-modal.html',
  styleUrl: './create-task-modal.scss'
})
export class CreateTaskModal {
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  title = '';
  description = '';
  type: TaskType = TaskType.OneShot;
  difficulty: TaskDifficulty = TaskDifficulty.Easy;

  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private taskService: TaskService) {}

  onSubmit(): void {
    if (!this.title.trim()) return;

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.taskService.createTask({
      title: this.title,
      description: this.description || undefined,
      type: this.type,
      difficulty: this.difficulty
    }).subscribe({
      next: () => {
        this.created.emit();
        this.close.emit();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.error ?? 'Failed to create task.');
        this.isLoading.set(false);
      }
    });
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.close.emit();
    }
  }
}