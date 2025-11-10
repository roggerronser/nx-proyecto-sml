import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Examen {
  id_examen: number;
  tipo_examen: string;
  diagnt_presuntivo: string;
  id_consulta: number;
  id_pdf?:number;
}

@Injectable({ providedIn: 'root' })
export class ExamenService {
  private examenes: Examen[] = [
    {
      id_examen: 1,
      tipo_examen: 'laboratorio',
      diagnt_presuntivo: 'Anemia leve',
      id_consulta: 1,
    },
    {
      id_examen: 2,
      tipo_examen: 'auxiliar',
      diagnt_presuntivo: 'Bronquitis',
      id_consulta: 2,
    },
  ];

  getAll(): Observable<Examen[]> {
    return of(this.examenes);
  }

  getById(id: number): Observable<Examen | undefined> {
    return of(this.examenes.find(e => e.id_examen === id));
  }

  add(data: Examen): void {
    const nuevoId =
      this.examenes.length > 0
        ? Math.max(...this.examenes.map(e => e.id_examen)) + 1
        : 1;

    const nuevoExamen: Examen = { ...data, id_examen: nuevoId };
    this.examenes.push(nuevoExamen);
    console.log('✅ Examen agregado:', nuevoExamen);
  }

  update(data: Examen): void {
    const index = this.examenes.findIndex(e => e.id_examen === data.id_examen);
    if (index !== -1) {
      this.examenes[index] = { ...data };
      console.log('🔄 Examen actualizado:', this.examenes[index]);
    }
  }

  delete(id: number): void {
    this.examenes = this.examenes.filter(e => e.id_examen !== id);
    console.log('🗑️ Examen eliminado. ID:', id);
  }

  /** 📤 Simula la subida de un archivo PDF */
  upload(file: File): Observable<{ filename: string }> {
    // Cuando tengas backend:
    // const formData = new FormData();
    // formData.append('file', file);
    // return this.http.post<{ filename: string }>(`${this.API_URL}/upload`, formData);

    console.log('📤 Simulando subida de archivo:', file.name);
    return of({ filename: file.name });
  }

  /** 🧩 Obtiene los exámenes de una consulta específica */
  getByConsulta(id_consulta: number): Observable<Examen[]> {
    return of(this.examenes.filter(e => e.id_consulta === id_consulta));
  }
}
