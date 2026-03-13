import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';


@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
   private router = inject(Router);
   private userService = inject(UserService);

    loginData = { email: '', password: '' };
 private toastr = inject(ToastrService); // Inject toastr service


onSubmit() {
    console.log('Login Attempt:', this.loginData);

    this.userService.loginUser(this.loginData.email, this.loginData.password).subscribe({
        next: (response) => {
            console.log('Raw API Response:', response); // ✅ Log raw response

            let userData;
            try {
                userData = typeof response === 'string' ? JSON.parse(response) : response;
                console.log('Parsed User Data:', userData); // ✅ Check parsed data
            } catch (error) {
                console.error('Error parsing response:', error);
                this.toastr.error('Unexpected server response!', 'Error');
                return;
            }

            // ✅ Corrected role extraction
            const userRole = userData?.data?.role || ''; // Extract role from nested `data`
            const token = userData?.token || ''; // Extract token if provided

            if (!userRole) {
                console.error('User role not found in response:', userData);
                this.toastr.error('User role missing, redirecting to home page.', 'Error');
                this.router.navigate(['/home']);
                return;
            }

            if (token) {
                localStorage.setItem('authToken', token); // ✅ Store token securely
            }

            this.toastr.success('Login successful! Redirecting...', 'Login Success');
            this.redirectBasedOnRole(userRole);
        },
        error: (error) => {
            console.error('Login Failed:', error);
            this.toastr.error('Invalid credentials! Please try again.', 'Login Error');
        }
    });
}

redirectBasedOnRole(role: string) {
    const dashboardRoutes: { [key: string]: string } = {
        'ADMIN': '/admin',
        'BRANCH_MANAGER': '/branch-manager',
        'CASHIER': '/cashier',
        'INVENTORY_MANAGER': '/inventory-staff',
        'HR_MANAGER': '/hr',
        'ACCOUNTANT': '/accountant'
    };

    const route = dashboardRoutes[role] || '/home'; // ✅ Default fallback

    console.log(`Redirecting to: ${route}`); // ✅ Log redirection path
    this.router.navigate([route]);
}

    navigateToRegister() {
      this.router.navigate(['/register']);
    }

    navigateToBack() {
      this.router.navigate(['/home']);
    }
}
