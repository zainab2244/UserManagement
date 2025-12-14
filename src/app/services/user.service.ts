import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
import { User } from '../model/user.type';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  http = inject(HttpClient);
  getUsers() {
    const URL = 'https://jsonplaceholder.typicode.com/users';
    return this.http.get<Array<User>>(URL);
  }

  getUserById(id: number) {
    const URL = `https://jsonplaceholder.typicode.com/users/${id}`;
    return this.http.get<User>(URL);
  }
}
