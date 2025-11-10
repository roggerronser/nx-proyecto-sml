import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Vacuna {
  id_vacuna: number;
  temperatura_vacuna: string;
  fc_vacuna: string;
  fr_vacuna: string;
  mucosa_vacuna: string;
  aplicacion_vacuna: string;
  fecha_vacuna: Date;
  proxima_vacuna: Date;
  estado_vacuna: number; // 0 pendiente, 1 aplicada, 3 vencida
  id_tipo_vacuna: number[];
  id_paciente: number;
}

@Injectable({ providedIn: 'root' })
export class VacunaService {
  private vacunas: Vacuna[] = [
    {
      id_vacuna: 1,
      temperatura_vacuna: '38.5',
      fc_vacuna: '80',
      fr_vacuna: '25',
      mucosa_vacuna: 'Rosada',
      aplicacion_vacuna: 'Antirrábica',
      fecha_vacuna: new Date('2025-10-20'),
      proxima_vacuna: new Date('2025-11-20'),
      estado_vacuna: 1,
      id_tipo_vacuna: [1, 2],
      id_paciente: 1,
    },
    {
      id_vacuna: 2,
      temperatura_vacuna: '38.2',
      fc_vacuna: '78',
      fr_vacuna: '24',
      mucosa_vacuna: 'Normal',
      aplicacion_vacuna: 'Parvovirus',
      fecha_vacuna: new Date('2025-06-10'),
      proxima_vacuna: new Date('2025-10-20'),
      estado_vacuna: 0,
      id_tipo_vacuna: [3],
      id_paciente: 2,
    },
  ];

  constructor() {
    this.actualizarEstados();
  }

  private actualizarEstados(): void {
    const hoy = new Date();
    this.vacunas = this.vacunas.map(v => {
      const proxima = new Date(v.proxima_vacuna);
      if (proxima < hoy && v.estado_vacuna !== 1) {
        return { ...v, estado_vacuna: 3 }; // vencida
      }
      return v;
    });
  }

  getAll(): Observable<Vacuna[]> {
    this.actualizarEstados();
    return of([...this.vacunas]);
  }

  add(v: Vacuna): void {
    const nuevoId = this.vacunas.length > 0
      ? Math.max(...this.vacunas.map(x => x.id_vacuna)) + 1
      : 1;
    this.vacunas.push({ ...v, id_vacuna: nuevoId });
  }

  update(v: Vacuna): void {
    const index = this.vacunas.findIndex(x => x.id_vacuna === v.id_vacuna);
    if (index !== -1) this.vacunas[index] = { ...v };
  }

  delete(id: number): void {
    this.vacunas = this.vacunas.filter(v => v.id_vacuna !== id);
  }
}
