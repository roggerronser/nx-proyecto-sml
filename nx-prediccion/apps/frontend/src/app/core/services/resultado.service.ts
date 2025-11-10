import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Resultado {
  id_resultado: number;
  diagnt_definitivo: string;
  tratamiento: string;
  prox_cita: string;
  observaciones: string;
  id_examen: number;
}

@Injectable({ providedIn: 'root' })
export class ResultadoService {
  private resultados: Resultado[] = [
    { id_resultado: 1, diagnt_definitivo: 'Anemia leve controlada', tratamiento: 'Suplemento de hierro y dieta balanceada', prox_cita: '2024-10-10', observaciones: 'Mejoría notable',  id_examen: 1 },
    { id_resultado: 2, diagnt_definitivo: 'Bronquitis leve', tratamiento: 'Antibióticos y reposo', prox_cita: '2024-09-25', observaciones: 'Revisión respiratoria próxima semana',  id_examen: 2 },
  ];

  getAll(): Observable<Resultado[]> { return of(this.resultados); }
  getById(id: number): Observable<Resultado | undefined> { return of(this.resultados.find(r => r.id_resultado === id)); }
  add(data: Resultado): void { data.id_resultado = this.resultados.length + 1; this.resultados.push(data); }
  update(data: Resultado): void {
    const i = this.resultados.findIndex(r => r.id_resultado === data.id_resultado);
    if (i !== -1) this.resultados[i] = data;
  }
  delete(id: number): void { this.resultados = this.resultados.filter(r => r.id_resultado !== id); }
}
