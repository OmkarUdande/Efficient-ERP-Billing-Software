import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-year',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './year.component.html',
  styleUrl: './year.component.css'
})
export class YearComponent {
  financialYears: string[] = ['2023', '2024', '2025'];

    selectYear(year: string) {
    console.log(`Selected Year: ${year}`);
  }

}
