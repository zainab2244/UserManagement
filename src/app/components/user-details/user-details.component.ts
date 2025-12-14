import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss'
})
export class UserDetailsComponent {
  user: any;
  userService = inject(UserService);
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const userId = this.route.snapshot.paramMap.get('id');
    console.log('User ID from route:', userId);

    if (userId) {
      this.userService.getUserById(+userId).subscribe(user => {
        this.user = user;
        console.log('User details:', user);
      });
  }

  }
  
}
