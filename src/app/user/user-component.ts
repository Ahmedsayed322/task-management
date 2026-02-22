import {
  Component,
  computed,
  EventEmitter,
  input,
  Input,
  output,
  Output,
} from '@angular/core';
import { DUMMY_USERS } from './dummyusers';
import { User } from './user.model';
// type User = {
//   name: string;
//   id: string;
//   avatar: string;
// };

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})
export class UserComponent {
  @Input({ required: true }) user?: User;
  @Input({ required: true }) isSelected?: boolean;
  @Output() select = new EventEmitter();

  get getAvatar() {
    return `assets/users/${this.user?.avatar}`;
  }
  onSelectUser() {
    this.select.emit(this.user);
  }
}
////////////////////////////////////////////////////////////////////////
// export class UserComponent {
//   @Input({ required: true }) user!: {
//     name: string;
//     id: string;
//     avatar: string;
//   };
//   @Output() select = new EventEmitter();
//   funselect = output<string>();
//   get getAvatar() {
//     return `assets/users/${this.user.avatar}`;
//   }
//   onSelectUser() {
//     this.funselect.emit(this.user.id);
//   }
// }

///////////////////////////////////////////////////////
// export class UserComponent {
//   // @Input() name!: string;
//   // @Input() avatar!: string;
//   // get getAvatar() {
//   //   return `assets/users/${this.avatar}`;
//   // }
//   //////////////////////////////////
//   @Input({required:true}) user!: { name: string; id: string; avatar: string };
//   get getAvatar() {
//     return `assets/users/${this.user.avatar}`;
//   }
//   /////////////////////////////
//   // user = input.required<{
//   //   name: string;
//   //   id: string;
//   //   avatar: string;
//   // }>();
//   // getAvatar = computed(() => `assets/users/${this.user().avatar}`);
//   ///////////////////////////////////////////////////////////////////
//   // selectedUser: dummy = signal(DUMMY_USERS[randomUser]);
//   // private selectedUser = signal(DUMMY_USERS[randomUser]);
//   // private getimg = computed(() => `assets/users/${this.selectedUser().avatar}`);
//   // c1 = signal(intial);
//   // total = computed(()=> this.c1() + 10)
//   // increaseCounter = () => {
//   //   this.c1.set(this.c1() + 1);
//   // };
//   // get name() {
//   //   return this.selectedUser().name;
//   // }
//   // get avatar() {
//   //   return this.getimg();
//   // }
//   onSelectUser() {
//     // const randomUser = Math.floor(Math.random() * DUMMY_USERS.length);
//     // // this.selectedUser = DUMMY_USERS[randomUser];
//     // this.selectedUser.set(DUMMY_USERS[randomUser]);
//   }
// }
