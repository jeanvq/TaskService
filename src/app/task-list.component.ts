import { Component } from '@angular/core';
import { TaskService, Task } from './task.service';
import { TaskDueDatePipe } from './task-due-date.pipe';
import { TaskHighlightDirective } from './task-highlight.directive';

@Component({
  selector: 'task-list',
  standalone: true,
  imports: [TaskDueDatePipe, TaskHighlightDirective],
  template: `
    <h2>Task List</h2>
    <form (submit)="addTask()">
      <input [(ngModel)]="newTaskDesc" placeholder="Task description" required />
      <input [(ngModel)]="newTaskDue" type="date" required />
      <select [(ngModel)]="newTaskPriority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
    <ul>
      <li *ngFor="let task of tasks | async" [appTaskHighlight]="{ priority: task.priority, completed: task.completed }">
        <span>{{ task.description }}</span>
        <span>Due: {{ task | taskDueDate }}</span>
        <span>Priority: {{ task.priority }}</span>
        <button (click)="completeTask(task.id)" [disabled]="task.completed">Complete</button>
      </li>
    </ul>
  `
})
export class TaskListComponent {
  tasks = this.taskService.tasks$;
  newTaskDesc = '';
  newTaskDue = '';
  newTaskPriority: 'low' | 'medium' | 'high' = 'low';

  constructor(private taskService: TaskService) {}

  /**
   * Adds a new task using TaskService.
   */
  addTask() {
    if (!this.newTaskDesc || !this.newTaskDue) return;
    const task: Task = {
      id: Date.now(),
      description: this.newTaskDesc,
      dueDate: new Date(this.newTaskDue),
      completed: false,
      priority: this.newTaskPriority
    };
    this.taskService.addTask(task);
    this.newTaskDesc = '';
    this.newTaskDue = '';
    this.newTaskPriority = 'low';
  }

  /**
   * Marks a task as completed.
   */
  completeTask(id: number) {
    this.taskService.completeTask(id);
  }
}
