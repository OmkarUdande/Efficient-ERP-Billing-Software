import { Routes } from '@angular/router';
import { HRComponent } from './hr.component';
import { EmpComponent } from './emp/emp.component';
import { AttendComponent } from './attend/attend.component';
import { HrdashboardComponent } from './hrdashboard/hrdashboard.component';
import { ScreenComponent } from './screen/screen.component';
import { OnboardComponent } from './onboard/onboard.component';


export const inventoryStaffRoutes: Routes = [
  { path: '', component: HRComponent },
  {path:'hrdashboard',component:HrdashboardComponent},
  {path:'emp',component:EmpComponent},
  {path:'attend',component:AttendComponent},
  {path:'screen',component:ScreenComponent},
  {path:'onboard',component:OnboardComponent}




];
