import { Pipe, PipeTransform } from '@angular/core';
import { Task } from './task.service';

/**
 * Custom pipe to format task due dates and highlight overdue tasks.
 * Usage: {{ task | taskDueDate }}
 */
@Pipe({ name: 'taskDueDate' })
export class TaskDueDatePipe implements PipeTransform {
  transform(task: Task): string {
    const now = new Date();
    const due = new Date(task.dueDate);
    let formatted = due.toLocaleDateString();
    if (!task.completed && due < now) {
      // Highlight overdue tasks
      formatted += ' (Overdue!)';
    }
    return formatted;
  }
}
