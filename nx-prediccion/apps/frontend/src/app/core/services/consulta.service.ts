import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Consulta {
  id_consulta: number;
  edad: number;
  anamnesis: string;
  caracteristica: string;
  temperatura: number;
  fc: number;
  fr: number;
  hidratacion: string;
  mucosas: string;
  tiempo_relleno_capilar: string;
  spo2: number;
  glucosa: number;
  presion_arterial: string;
  otros: string;
  fecha_consulta: string;
  estado_consulta: number;
  id_sintoma: number[]; 
  id_paciente: number;
}

@Injectable({ providedIn: 'root' })
export class ConsultaService {
  private consultas: Consulta[] = [
    {
      id_consulta: 1,
      edad: 3,
      anamnesis: 'Pérdida de apetito y fiebre leve.',
      caracteristica: 'Actitud decaída',
      temperatura: 38.8,
      fc: 82,
      fr: 25,
      hidratacion: 'Normal',
      mucosas: 'Rosadas',
      tiempo_relleno_capilar: '2s',
      spo2: 98,
      glucosa: 90,
      presion_arterial: '120/80',
      otros: 'Vacunado correctamente',
      fecha_consulta: '2024-08-12',
      estado_consulta: 1,
      id_sintoma: [1, 3],  
      id_paciente: 1,
    },
    {
      id_consulta: 2,
      edad: 2,
      anamnesis: 'Tos persistente y secreción nasal.',
      caracteristica: 'Respira con dificultad',
      temperatura: 39.0,
      fc: 88,
      fr: 30,
      hidratacion: 'Leve deshidratación',
      mucosas: 'Pálidas',
      tiempo_relleno_capilar: '3s',
      spo2: 93,
      glucosa: 95,
      presion_arterial: '118/76',
      otros: 'Se indica control',
      fecha_consulta: '2024-09-05',
      estado_consulta: 0,
      id_sintoma: [2],     
      id_paciente: 2,
    },
    {
      id_consulta: 3,
      edad: 2,
      anamnesis: 'Tos persistente y secreción nasal.',
      caracteristica: 'Respira con dificultad',
      temperatura: 39.0,
      fc: 88,
      fr: 30,
      hidratacion: 'Leve deshidratación',
      mucosas: 'Pálidas',
      tiempo_relleno_capilar: '3s',
      spo2: 93,
      glucosa: 95,
      presion_arterial: '118/76',
      otros: 'Se indica control',
      fecha_consulta: '2024-09-05',
      estado_consulta: 1,
      id_sintoma: [1, 2],
      id_paciente: 1,
    },
  ];

  getAll(): Observable<Consulta[]> {
    return of(this.consultas);
  }

  getById(id: number): Observable<Consulta | undefined> {
    return of(this.consultas.find(c => c.id_consulta === id));
  }

  add(data: Consulta): void {
    data.id_consulta = this.consultas.length + 1;
    this.consultas.push(data);
  }

  update(data: Consulta): void {
    const i = this.consultas.findIndex(c => c.id_consulta === data.id_consulta);
    if (i !== -1) {
      this.consultas[i] = data;
    }
  }

  delete(id: number): void {
    this.consultas = this.consultas.filter(c => c.id_consulta !== id);
  }
}
