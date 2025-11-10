import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Cliente {
  id_cliente: number;
  nombres: string;
  apellidos: string;
  direccion: string;
  telefono: number;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private propietarios: Cliente[] = [
    { id_cliente: 1, nombres: 'Carlos', apellidos: 'Quispe Ramos', direccion: 'Av. Los Olivos 123', telefono: 987654321 },
    { id_cliente: 2, nombres: 'María', apellidos: 'Gonzales Pérez', direccion: 'Jr. Amazonas 456', telefono: 912345678 },
  ];

  getAll(): Observable<Cliente[]> {
    return of(this.propietarios);
  }

  getById(id: number): Observable<Cliente | undefined> {
    return of(this.propietarios.find(p => p.id_cliente === id));
  }

  add(data: Cliente): void {
    data.id_cliente = this.propietarios.length + 1;
    this.propietarios.push(data);
  }

  update(data: Cliente): void {
    const index = this.propietarios.findIndex(p => p.id_cliente === data.id_cliente);
    if (index !== -1) this.propietarios[index] = data;
  }

  delete(id: number): void {
    this.propietarios = this.propietarios.filter(p => p.id_cliente !== id);
  }

  // Para conectar con NestJS + Prisma:
  // constructor(private http: HttpClient) {}
  // private API_URL = 'http://localhost:3000/propietario';
  // getAll(): Observable<Propietario[]> { return this.http.get<Propietario[]>(this.API_URL); }

}
