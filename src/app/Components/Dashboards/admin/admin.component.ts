import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterModule } from '@angular/router';
import { adminRoutes } from './admin.routes';
import { AddashboardComponent } from './addashboard/addashboard.component';
import { ManageuserComponent } from './manageuser/manageuser.component';
import { PermissionComponent } from './permission/permission.component';
import { YearComponent } from './year/year.component';



@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,RouterModule,AddashboardComponent,ManageuserComponent,PermissionComponent,YearComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

 currentView = 'addashboard'; // Set default view
  profileMenuVisible: boolean = false;

  toggleProfileMenu(): void {
    this.profileMenuVisible = !this.profileMenuVisible;
  }




  collapsedMenus: { [key: string]: boolean } = {}; // Track collapsed state for each menu
  isSidebarOpen = false;
  isSidebarClosed = false;
  sidebarItems: string[] = ['Option 1', 'Option 2', 'Option 3'];
  selectedItem: string | null = null;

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
