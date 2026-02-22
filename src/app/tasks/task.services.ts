import { Injectable } from '@angular/core';
import { dummyTasks } from './Dummy_Tasks';
import { newTask } from './newTask.model';
@Injectable({ providedIn: 'root' })
export class TaskServices {
  private Tasks = dummyTasks;
  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.Tasks = JSON.parse(tasks);
    }
  }
  private savetoLocal() {
    localStorage.setItem('tasks', JSON.stringify(this.Tasks));
  }
  getTasks(userId: string) {
    return this.Tasks.filter((ele) => ele.userId === userId);
  }
  pushTsk(task: newTask, userId: string) {
    const newTask = {
      id: `t${this.Tasks.length + 1}`,
      userId: userId,
      title: task.title,
      summary: task.summary,
      dueDate: task.dueDate,
    };
    this.Tasks.push(newTask);
    this.savetoLocal();
  }
  deleteTask = (id: string) => {
    this.Tasks = this.Tasks.filter((e) => e.id !== id);
    this.savetoLocal();
  };
}
