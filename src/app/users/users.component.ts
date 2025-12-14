import { Component, inject, signal } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../model/user.type';
import { error } from 'console';
import { catchError } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from "@angular/router";
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-users',
  imports: [CommonModule, RouterModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  userService = inject(UserService);
  route = inject(Router);
  users = signal(<Array<User>>([]))

  ngOnInit() : void {
    this.userService.getUsers()
    .pipe(
      catchError((error) => {
        console.error('Error fetching users:', error);
        throw error
      })
    ).subscribe((userList) => {
      this.users.set(userList);
    });
  }
  goToUser(id: number) {
    const userId = this.route.navigate(['/users', id]);
    console.log('User ID from route:', userId);
  }
}
