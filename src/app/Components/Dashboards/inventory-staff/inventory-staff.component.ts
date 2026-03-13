import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';  // ✅ Import NgClass
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterModule } from '@angular/router';
import { inventoryStaffRoutes } from './inventory-staff.routes';
import { provideRouter } from '@angular/router';
import { StockComponent } from './stock/stock.component';
import { IndashboardComponent } from './indashboard/indashboard.component';
import { RestockComponent } from './restock/restock.component';
import { PurchaseComponent } from './purchase/purchase.component';
import { IncomingComponent } from './incoming/incoming.component';
import { SuppliersComponent } from './suppliers/suppliers.component';

@Component({
  selector: 'app-inventory-staff',
  standalone: true,
  imports: [CommonModule, RouterModule,StockComponent, IndashboardComponent,RestockComponent, IncomingComponent,PurchaseComponent,SuppliersComponent],
  templateUrl: './inventory-staff.component.html',
  styleUrl: './inventory-staff.component.css'
})
export class InventoryStaffComponent {
   showStock = false; // Controls visibility of the stock component
currentView = 'dashboard'; // Set dashboard as default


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



