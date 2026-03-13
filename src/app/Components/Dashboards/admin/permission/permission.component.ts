import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Request {
  name: string;
  accessRequested: string;
  role: string;
  status: string;
}

@Component({
  selector: 'app-permission',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './permission.component.html',
  styleUrl: './permission.component.css'
})
export class PermissionComponent {
  requests: Request[] = [
    { name: 'John Doe', accessRequested: 'Admin Panel', role: 'Admin', status: 'Pending' },
    { name: 'Jane Smith', accessRequested: 'Sales Reports', role: 'Editor', status: 'Pending' }
  ];

    approveRequest(index: number) {
    this.requests[index].status = 'Approved';
  }

  rejectRequest(index: number) {
    this.requests.splice(index, 1); // Remove request upon rejection
  }

}
