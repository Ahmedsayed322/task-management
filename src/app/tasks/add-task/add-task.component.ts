import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskServices } from '../task.services';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent {
  @Output() close = new EventEmitter();

  @Input({ required: true }) id!: string;
  // constructor(private taskService: TaskServices) {}
  private taskService = inject(TaskServices);

  enterdTitle = '';
  enterdSummary = '';
  enterdData = '';
  colseAddingTask() {
    this.close.emit();
  }
  onSubmit() {
    this.taskService.pushTsk(
      {
        title: this.enterdTitle,
        summary: this.enterdSummary,
        dueDate: this.enterdData,
      },
      this.id
    );
    this.close.emit();
  }
}
