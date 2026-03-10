import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskListComponent } from './task-list.component';
import { TaskDueDatePipe } from './task-due-date.pipe';
import { TaskHighlightDirective } from './task-highlight.directive';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskListComponent, TaskDueDatePipe, TaskHighlightDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('taskService-app');
}
