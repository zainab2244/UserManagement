import { Routes } from '@angular/router';

export const routes: Routes = [
    {  
        path: '',
        loadComponent: () => {
            return import('./home/home.component').then(m => m.HomeComponent)
        }
    },
    {
        path : 'users',
        loadComponent: () => {
            return import('./users/users.component').then(m => m.UsersComponent)
        }
    },
    {
        path : 'add-user',
        loadComponent: () => {
            return import('./add-user/add-user.component').then(m => m.AddUserComponent)
        }
    }
    ,{
        path : 'users/:id',
        loadComponent: () => {
            return import('./components/user-details/user-details.component').then(m => m.UserDetailsComponent)
        }
    }

];
