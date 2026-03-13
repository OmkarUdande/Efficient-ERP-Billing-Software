import { Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AddashboardComponent } from './addashboard/addashboard.component';
import { ManageuserComponent } from './manageuser/manageuser.component';
import { PermissionComponent } from './permission/permission.component';
import { YearComponent } from './year/year.component';


export const adminRoutes: Routes = [
  { path: '', component: AddashboardComponent },
  { path: 'manageruser', component: ManageuserComponent },
  { path: 'permission', component: PermissionComponent },
  { path: 'year', component: YearComponent },
];
