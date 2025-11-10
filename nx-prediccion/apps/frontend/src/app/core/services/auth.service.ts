import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from './admin.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticated = false;

  constructor(private adminService: AdminService, private router: Router) {}

  login(username: string, password: string): boolean {
    const admin = this.adminService.getAdmin();

    if (username === admin.username && password === admin.password) {
      this.isAuthenticated = true;
      localStorage.setItem('admin', 'true');
      return true;
    }
    return false;
  }

  logout() {
    this.isAuthenticated = false;
    localStorage.removeItem('admin');
    this.router.navigate(['/auth/login']); 
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || !!localStorage.getItem('admin');
  }
}
