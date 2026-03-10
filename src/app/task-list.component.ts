import { Component } from '@angular/core';
import { TaskService, Task } from './task.service';
import { TaskDueDatePipe } from './task-due-date.pipe';
import { TaskHighlightDirective } from './task-highlight.directive';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskDueDatePipe, TaskHighlightDirective],
  template: `
    <div class="container mt-4">
      <div class="card p-4 mb-4">
        <h2 class="mb-3">Task List</h2>
        <form (submit)="addTask()" class="row g-2 align-items-end">
          <div class="col-md-4">
            <input [(ngModel)]="newTaskDesc" name="desc" class="form-control bg-dark text-light" placeholder="Task description" required />
          </div>
          <div class="col-md-3">
            <input [(ngModel)]="newTaskDue" name="due" class="form-control bg-dark text-light" type="date" required />
          </div>
          <div class="col-md-3">
            <select [(ngModel)]="newTaskPriority" name="priority" class="form-select bg-dark text-light">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div class="col-md-2">
            <button type="submit" class="btn btn-primary w-100">Add Task</button>
          </div>
        </form>
      </div>
      <ul class="list-group">
        <li *ngFor="let task of tasks | async" class="list-group-item bg-dark text-light mb-2 d-flex justify-content-between align-items-center" [appTaskHighlight]="{ priority: task.priority, completed: task.completed }">
          <div>
            <span class="fw-bold">{{ task.description }}</span>
            <span class="ms-3">Due: <span class="badge badge-date">{{ task | taskDueDate }}</span></span>
            <span class="ms-3">Priority:
              <span
                class="badge"
                [ngClass]="{
                  'badge-priority-high': task.priority === 'high',
                  'badge-priority-medium': task.priority === 'medium',
                  'badge-priority-low': task.priority === 'low'
                }"
              >
                {{ task.priority }}
              </span>
            </span>
          </div>
          <button (click)="completeTask(task.id)" [disabled]="task.completed" class="btn btn-success">Complete</button>
        </li>
      </ul>
    </div>
  `
})
export class TaskListComponent {
  tasks;
  newTaskDesc = '';
  newTaskDue = '';
  newTaskPriority: 'low' | 'medium' | 'high' = 'low';

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.tasks$;
  }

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
