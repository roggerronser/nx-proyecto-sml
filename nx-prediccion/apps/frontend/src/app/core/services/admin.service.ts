import { Injectable } from '@angular/core';

export interface Admin {
  id_admin: number;
  nombre: string;
  apellido: string;
  telefono: string;
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  // Lista de administradores (puedes agregar más)
  private admins: Admin[] = [
    {
      id_admin: 1,
      nombre: 'admin',
      apellido: 'Pérez',
      telefono: '987654321',
      username: 'admin',
      password: '1234',
    },
    {
      id_admin: 2,
      nombre: 'Rogger',
      apellido: 'Vega',
      telefono: '999888777',
      username: 'rogger',
      password: '1234',
    },
  ];

  getAdmins(): Admin[] {
    return this.admins;
  }

  getAdminByUsername(username: string): Admin | undefined {
    return this.admins.find(admin => admin.username === username);
  }

  addAdmin(newAdmin: Admin) {
    newAdmin.id_admin = this.admins.length + 1;
    this.admins.push(newAdmin);
  }

  updateAdmin(id: number, updatedData: Partial<Admin>) {
    const index = this.admins.findIndex(a => a.id_admin === id);
    if (index !== -1) {
      this.admins[index] = { ...this.admins[index], ...updatedData };
    }
  }

  deleteAdmin(id: number) {
    this.admins = this.admins.filter(a => a.id_admin !== id);
  }
}
