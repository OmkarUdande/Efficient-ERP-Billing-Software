import { Routes } from '@angular/router';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { HomeComponent } from './Components/home/home.component';
import { AdminComponent } from './Components/Dashboards/admin/admin.component';
import { BranchManagerComponent } from './Components/Dashboards/branch-manager/branch-manager.component';
import { InventoryStaffComponent } from './Components/Dashboards/inventory-staff/inventory-staff.component';
import { CashierComponent } from './Components/Dashboards/cashier/cashier.component';
import { HRComponent } from './Components/Dashboards/hr/hr.component';
import { AccountantComponent } from './Components/Dashboards/accountant/accountant.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // Redirect root to home
  { path: 'home', title: 'Home Page', component: HomeComponent },
  { path: 'dashboard', title: 'Dashboard Page', component: DashboardComponent }, // Uncomment if needed
  { path: 'login', title: 'LogIn Page', component: LoginComponent },
  { path: 'register', title: 'Registration Page', component: RegisterComponent },
  { path: 'admin', title: 'Admin Page', component: AdminComponent },
  { path: 'branch-manager', title: 'Branch Manager Page', component: BranchManagerComponent },
  { path: 'inventory-staff', title: 'Inventory Staff Page', component: InventoryStaffComponent },
  { path: 'hr', title: 'Human Resource Page', component: HRComponent },
  { path: 'accountant', title: 'Accountant Page', component: AccountantComponent },
  { path: 'cashier', title: 'Cashier Page', component: CashierComponent },
  { path: '**', redirectTo: 'home' } // Catch-all route redirects to home
];
