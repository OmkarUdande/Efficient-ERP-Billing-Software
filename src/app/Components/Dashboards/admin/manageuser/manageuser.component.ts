import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface User {
  name: string;
  email: string;
  role: string;
  status: string;
}

@Component({
  selector: 'app-manageuser',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manageuser.component.html',
  styleUrl: './manageuser.component.css'
})
export class ManageuserComponent {
 users: User[] = [
    { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Deactivated' }
  ];

}
