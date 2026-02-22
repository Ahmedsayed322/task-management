import { Component, inject, Input, Output, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import {type Task } from '../task.model';
import { CardComponent } from "../../shared/card/card.component";
import { TaskServices } from '../task.services';

@Component({
  selector: 'app-task',
  imports: [CardComponent,DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  @Input({ required: true }) task?: Task;
  taskService=inject(TaskServices)
  completeTask=()=>{
    this.taskService.deleteTask(this.task!.id)
  }
}
