import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';  // ✅ Import NgClass
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AcdashboardComponent } from './acdashboard/acdashboard.component';
import { InvoicesComponent } from './invoices/invoices.component';
import { MonthComponent } from './month/month.component';
import { PaymentsComponent } from './payments/payments.component';
import { PlComponent } from './pl/pl.component';
import { TaxComponent } from './tax/tax.component';

@Component({
  selector: 'app-accountant',
  standalone: true,
  imports: [CommonModule, AcdashboardComponent,InvoicesComponent,MonthComponent,PaymentsComponent,TaxComponent,PlComponent],
  templateUrl: './accountant.component.html',
  styleUrl: './accountant.component.css'
})
export class AccountantComponent {

    currentView='acdashboard';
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
