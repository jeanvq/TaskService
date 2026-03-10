import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

/**
 * Custom directive to highlight high-priority tasks and apply strike-through to completed tasks.
 * Usage: <div [appTaskHighlight]="{ priority: task.priority, completed: task.completed }">...</div>
 */
@Directive({ selector: '[appTaskHighlight]' })
export class TaskHighlightDirective implements OnChanges {
  @Input('appTaskHighlight') taskData!: { priority: 'low' | 'medium' | 'high'; completed: boolean };

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    const { priority, completed } = this.taskData;
    // Reset styles
    this.el.nativeElement.style.backgroundColor = '';
    this.el.nativeElement.style.textDecoration = '';
    // Highlight high-priority
    if (priority === 'high') {
      this.el.nativeElement.style.backgroundColor = '#ffcccc';
    }
    // Strike-through completed
    if (completed) {
      this.el.nativeElement.style.textDecoration = 'line-through';
    }
  }
}
