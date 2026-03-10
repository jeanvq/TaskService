import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  description: string;
  dueDate: Date;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  // In-memory array to store tasks
  private tasks: Task[] = [];

  // BehaviorSubject to manage task state
  private tasksSubject = new BehaviorSubject<Task[]>(this.tasks);

  // Observable for components to subscribe to task updates
  tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  /**
   * Adds a new task to the list and updates the observable.
   */
  addTask(task: Task): void {
    this.tasks.push(task);
    this.tasksSubject.next([...this.tasks]);
  }

  /**
   * Marks a task as completed and updates the observable.
   */
  completeTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
      this.tasksSubject.next([...this.tasks]);
    }
  }

  /**
   * Returns the current list of tasks.
   */
  getTasks(): Task[] {
    return [...this.tasks];
  }
}
