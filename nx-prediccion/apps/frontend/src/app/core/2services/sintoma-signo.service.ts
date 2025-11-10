import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface SintomaSigno {
  id_sintoma_signo: number;
  sintoma_signo: string;
}

@Injectable({ providedIn: 'root' })
export class SintomaSignoService {
  private signos: SintomaSigno[] = [
    { id_sintoma_signo: 1, sintoma_signo: 'Fiebre, letargo, pérdida de apetito' },
    { id_sintoma_signo: 2, sintoma_signo: 'Tos seca, dificultad respiratoria' },
    { id_sintoma_signo: 3, sintoma_signo: 'Fr3, letargo, pérdida de apetito' },
    { id_sintoma_signo: 4, sintoma_signo: 'T004 seca, dificultad respiratoria' },
  ];

  getAll(): Observable<SintomaSigno[]> {
    return of(this.signos);
  }

  getById(id: number): Observable<SintomaSigno | undefined> {
    return of(this.signos.find(s => s.id_sintoma_signo === id));
  }

  add(data: SintomaSigno): void {
    data.id_sintoma_signo = this.signos.length + 1;
    this.signos.push(data);
  }

  update(data: SintomaSigno): void {
    const i = this.signos.findIndex(s => s.id_sintoma_signo === data.id_sintoma_signo);
    if (i !== -1) {
      this.signos[i] = data;
    }
  }

  delete(id: number): void {
    this.signos = this.signos.filter(s => s.id_sintoma_signo !== id);
  }
}

