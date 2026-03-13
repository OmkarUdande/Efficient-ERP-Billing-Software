import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PopregisterComponent } from '../register/popregister/popregister.component';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms'; // Import FormsModule

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [MatDialogModule, FormsModule], // Add FormsModule
})
export class RegisterComponent {
  private userService = inject(UserService);
  private dialog = inject(MatDialog);
roles = ['ADMIN', 'BRANCH_MANAGER', 'CASHIER', 'INVENTORY_MANAGER', 'HR_MANAGER', 'ACCOUNTANT'];

  registerData = {
    username: '',
    password: '',
    email: '',
    phoneNumber: '',
    role: '',
    active: true,
  };

 onSubmit() {
    console.log('Register Data:', this.registerData); // Debugging Step

    this.userService.registerUser(this.registerData).subscribe({
      next: (response) => {
        const successMessage = response?.message || 'Registration Successful!';
        this.dialog.open(PopregisterComponent, {
          width: '350px',
          data: { message: successMessage },
        });
      },
      error: (error) => {
        console.error('Registration Error:', error);
        alert(`Error: ${error.message}`); // Optional: Show error alert
      },
    });
}


}
