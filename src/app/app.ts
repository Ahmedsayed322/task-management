import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header-component/header-component';
import { UserComponent } from './user/user-component';
import { DUMMY_USERS } from './user/dummyusers';
import { Tasks } from './tasks/tasks';
// import { NgFor,NgIf } from "@angular/common";
interface user {
  name: string;
  id: string;
  avatar: string;
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    UserComponent,
    Tasks,
    // NgFor,NgIf
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  myUsers = DUMMY_USERS;
  selectedId = signal('');
  user?: user;
  onSelectUser(user: { name: string; id: string; avatar: string }) {
    this.selectedId.set(user.id);
    this.user = user;
  }
}
