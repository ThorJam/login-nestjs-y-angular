import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { SignUp } from './auth/sign-up/sign-up';
import { privateGuard, publicGuard } from './shared/guards/auth.guard';
import { LogIn } from './auth/log-in/log-in';

export const routes: Routes = [
    {
        path: '',
        canActivate: [privateGuard],
        component: Dashboard
    },
    {
        path: 'auth/log-in',
        canActivate: [publicGuard],
        component: LogIn
    },
    {
        path: 'auth/sign-up',
        canActivate: [publicGuard],
        component: SignUp
    },
    
    {
        path: '**',
        redirectTo: ''
    }
];
