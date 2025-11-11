import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from './admin.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticated = false;
  private currentAdmin: any = null;

  constructor(private adminService: AdminService, private router: Router) {}

  login(username: string, password: string): boolean {
    const admin = this.adminService
      .getAdmins()
      .find(a => a.username === username && a.password === password);

    if (admin) {
      this.isAuthenticated = true;
      this.currentAdmin = admin;
      localStorage.setItem('admin', JSON.stringify(admin));
      return true;
    }
    return false;
  }

  logout() {
    this.isAuthenticated = false;
    this.currentAdmin = null;
    localStorage.removeItem('admin');
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || !!localStorage.getItem('admin');
  }

  getCurrentAdmin() {
    if (this.currentAdmin) return this.currentAdmin;
    const stored = localStorage.getItem('admin');
    return stored ? JSON.parse(stored) : null;
  }
}
