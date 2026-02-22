import { Component, computed, inject, Input, input } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { dummyTasks } from './Dummy_Tasks';
import { User } from '../user/user.model';
import { AddTaskComponent } from './add-task/add-task.component';
import { newTask } from './newTask.model';
import { CardComponent } from '../shared/card/card.component';
import { TaskServices } from './task.services';

@Component({
  selector: 'app-tasks',
  imports: [TaskComponent, AddTaskComponent, CardComponent],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  Tasks = dummyTasks;
  @Input({ required: true }) user!: User;
  addTask = false;
  // taskService = new TaskServices();
  // constructor(private taskService: TaskServices) {}
  private taskService = inject(TaskServices);
  get getUserTasks() {
    return this.taskService.getTasks(this.user.id);
  }
  closeAddingTask() {
    this.addTask = false;
  }
  openAddingTask = () => {
    this.addTask = true;
  };

}
// user = input.required<{
//     name: string;
//     id: string;
//     avatar: string;
//   }>();
//   getUserTask = computed(() =>
//     dummyTasks.filter((ele) => ele.userId === this.user().id)
//   );
