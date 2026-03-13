import { Component, AfterViewInit } from '@angular/core';
import Swiper from 'swiper';
import 'swiper/css';
import { Router } from "@angular/router";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements AfterViewInit {
searchTerm = '';
results = [
  { title: 'Inventory Dashboard', description: 'Track stock levels and supplier analytics', icon: 'fas fa-boxes' },
  { title: 'Billing Invoices', description: 'Manage bills, payments, and receipts', icon: 'fas fa-file-invoice-dollar' },
  { title: 'Customer Support', description: 'View tickets and resolve customer issues', icon: 'fas fa-headset' },
  { title: 'Sales Reports', description: 'Visualize performance and revenue charts', icon: 'fas fa-chart-line' }
];

get filteredResults() {
  return this.searchTerm
    ? this.results.filter(item =>
        item.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    : [];
}
// placeholder Function




// placeholder Function ends

  constructor(private router: Router) { }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
  navigateToAdmin() {
    this.router.navigate(['/admin']);
  }
  navigateToBranchManager() {
    this.router.navigate(['/branch-manager']);
  }
  navigateToCashier() {
    this.router.navigate(['/cashier']);
  }
  navigateToHR() {
    this.router.navigate(['/hr']);
  }

  navigateToInventory() {
    this.router.navigate(['/inventory-staff']);
  }
  navigateToAccountant() {
    this.router.navigate(['/accountant']);
  }
  ngAfterViewInit() {
    new Swiper('.mySwiper', {
      direction: 'horizontal',
      slidesPerView: 'auto',
      spaceBetween: 40, // More spacing between logos
      loop: true,
      autoplay: {
        delay: 0, // Continuous sliding (no pause)
        disableOnInteraction: false
      },
      speed: 2500, // Smooth transition speed
    });
  }
}
