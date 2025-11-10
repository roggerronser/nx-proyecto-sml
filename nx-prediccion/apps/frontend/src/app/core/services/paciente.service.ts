import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Paciente {
  id_paciente: number;
  paciente: string;
  especie: string;
  raza: string;
  sexo: string;
  id_cliente: number;
}

@Injectable({ providedIn: 'root' })
export class PacienteService {
  private pacientes: Paciente[] = [
    { id_paciente: 1, paciente: 'Boby',especie:'Perro', raza: 'Labrador', sexo: 'Macho', id_cliente: 1 },
    { id_paciente: 2, paciente: 'Stinger',especie:'Perro', raza: 'Labrador', sexo: 'Macho', id_cliente: 1 },
    { id_paciente: 3, paciente: 'Luna',especie:'gato', raza: 'Persa', sexo: 'Hembra', id_cliente: 2 },
  ];

  getAll(): Observable<Paciente[]> {
    return of(this.pacientes);
  }

  getById(id: number): Observable<Paciente | undefined> {
    return of(this.pacientes.find(p => p.id_paciente === id));
  }

  add(data: Paciente): void {
    data.id_paciente = this.pacientes.length + 1;
    this.pacientes.push(data);
  }

  update(data: Paciente): void {
    const index = this.pacientes.findIndex(p => p.id_paciente === data.id_paciente);
    if (index !== -1) {
      this.pacientes[index] = data;
    }
  }

  delete(id: number): void {
    this.pacientes = this.pacientes.filter(p => p.id_paciente !== id);
  }

  // Optional: To connect to NestJS + Prisma
  // constructor(private http: HttpClient) {}
  // private API_URL = 'http://localhost:3000/paciente';
}
