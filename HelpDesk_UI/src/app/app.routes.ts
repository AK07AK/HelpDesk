import { Routes } from '@angular/router';
import { HomeScreen } from './home-screen/home-screen';
import { Admin } from './admin/admin';
export const routes: Routes = [
    {path:"home",component: HomeScreen},
    {path: '', redirectTo: 'home', pathMatch: 'full' },
    {path:"admin",component:Admin}
];
