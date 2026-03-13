import { Routes } from '@angular/router';
import { BranchManagerComponent } from './branch-manager.component';
import { AttendanceComponent } from './attendance/attendance.component';
import { BrdashboardComponent } from './brdashboard/brdashboard.component';
import { PayComponent } from './pay/pay.component';
import { ReportComponent } from './report/report.component';
import { ShiftComponent } from './shift/shift.component';
import { StaffComponent } from './staff/staff.component';

export const branchManagerRoutes: Routes = [
  { path: '', component: BrdashboardComponent }, // Default view
  { path: 'attendance', component: AttendanceComponent },
  { path: 'pay', component: PayComponent },
  { path: 'report', component: ReportComponent },
  { path: 'shift', component: ShiftComponent },
  { path: 'staff', component: StaffComponent }
];
