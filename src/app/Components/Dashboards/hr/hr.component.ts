import { Component, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HrdashboardComponent } from './hrdashboard/hrdashboard.component';
import { EmpComponent } from './emp/emp.component';
import { AttendComponent } from './attend/attend.component';
import { ScreenComponent } from './screen/screen.component';
import { OnboardComponent } from './onboard/onboard.component';



@Component({
  selector: 'app-hr',
  standalone: true,
  imports: [ CommonModule,HrdashboardComponent,EmpComponent, AttendComponent, ScreenComponent ,OnboardComponent],
  templateUrl: './hr.component.html',
  styleUrls: ['./hr.component.css']
})
export class HRComponent  {

    currentView="hrdashboard";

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
