import { Injectable } from '@angular/core';

export interface Admin {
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

  private admin: Admin = {
    nombre: 'admin',
    apellido: 'Pérez',
    telefono: '987654321',
    username: 'admin',
    password: '1234',
  };

  getAdmin(): Admin {
    return this.admin;
  }

  updateAdmin(data: Admin) {
    this.admin = { ...data };
  }

}
