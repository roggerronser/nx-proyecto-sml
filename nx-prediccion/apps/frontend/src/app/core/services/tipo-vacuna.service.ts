import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface TipoVacuna {
  id_tipo_vacuna: number;
  tipo_vacuna: string;
}

@Injectable({
  providedIn: 'root'
})
export class TipoVacunaService {
  [x: string]: any;

  private sintomaData: TipoVacuna[] = [
    { id_tipo_vacuna: 1, tipo_vacuna: 'Triple Felina '},
    { id_tipo_vacuna: 2, tipo_vacuna: 'Leucemia',},
    { id_tipo_vacuna: 3, tipo_vacuna: 'Distemper',},
    { id_tipo_vacuna: 4, tipo_vacuna: 'Parvovirus', },
    { id_tipo_vacuna: 4, tipo_vacuna: 'Hepatitis',},
    { id_tipo_vacuna: 6, tipo_vacuna: 'Parainfluenza',},
    { id_tipo_vacuna: 7, tipo_vacuna: 'Leptospira', },
    { id_tipo_vacuna: 8, tipo_vacuna: 'Rabia', },
  ];

  getAll(): Observable<TipoVacuna[]> {
    return of(this.sintomaData);
  }

}
