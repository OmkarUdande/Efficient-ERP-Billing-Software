import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';  // ✅ Import NgClass
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { branchManagerRoutes} from './branch-manager.routes';
import { AttendanceComponent } from './attendance/attendance.component';
import { BrdashboardComponent } from './brdashboard/brdashboard.component';
import { PayComponent } from './pay/pay.component';
import { ReportComponent } from './report/report.component';
import { ShiftComponent } from './shift/shift.component';
import { StaffComponent } from './staff/staff.component';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-branch-manager',
  standalone: true,
  imports: [CommonModule, RouterModule,AttendanceComponent, BrdashboardComponent, PayComponent, ReportComponent, ShiftComponent, StaffComponent],
  templateUrl: './branch-manager.component.html',
  styleUrl: './branch-manager.component.css'
})
export class BranchManagerComponent {
  currentView = 'brdashboard'; // Set Dashboard as Default View

 profileMenuVisible: boolean = false;

  toggleProfileMenu(): void {
    this.profileMenuVisible = !this.profileMenuVisible;
  }






     private router = inject(Router); // Correct way to inject Router in a standalone component
     private toastr = inject(ToastrService); // Inject toastr service

     constructor() {
       console.log('AdminComponent Loaded');
     }


   navigateToHome() {
    this.toastr.success('You Successfully logged out.', 'Logout'); // Show notification
    this.router.navigate(['/home']); // Redirect to home
  }


     toggleMenu(menu: string) {
       // Toggle the clicked menu's state while keeping others open
       this.collapsedMenus[menu] = !this.collapsedMenus[menu];
     }
      collapsedMenus: { [key: string]: boolean } = {}; // Track collapsed state for each menu
  isSidebarOpen = false;
  isSidebarClosed = false;
  sidebarItems: string[] = ['Option 1', 'Option 2', 'Option 3'];
  selectedItem: string | null = null;

     toggleSidebar() {
       this.isSidebarOpen = !this.isSidebarOpen;
       this.isSidebarClosed = !this.isSidebarClosed;

       if (this.isSidebarClosed) {
         this.sidebarItems = [];
       } else {
         this.sidebarItems = ['Home', 'Profile', 'Settings', 'Reports'];
       }
     }

     selectItem(item: string) {
       this.selectedItem = item;
     }
   }

