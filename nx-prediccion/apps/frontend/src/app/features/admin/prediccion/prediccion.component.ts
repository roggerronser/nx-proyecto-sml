import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Sintoma, SintomaService } from '../../../core/services/sintoma.service';

@Component({
  selector: 'app-prediccion',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSelectModule, MatButtonModule],
  templateUrl: './prediccion.component.html',
  styleUrls: ['./prediccion.component.scss']
})
export class PrediccionComponent implements OnInit {
  sintomas: Sintoma[] = [];
  seleccionados: number[] = [];
  resultadoPrincipal: string | null = null;
  alternativos: { diagnostico: string; probabilidad: number }[] = [];

  constructor(private sintomaService: SintomaService) {}

  ngOnInit(): void {
    this.sintomaService.getSintomas().subscribe((data) => (this.sintomas = data));
  }

  predecir(): void {
    fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_sintoma: this.seleccionados })
    })
      .then((res) => res.json())
      .then((data) => {
        this.resultadoPrincipal = data.principal;
        this.alternativos = data.alternativos;
      })
      .catch((err) => console.error('Error al predecir:', err));
  }
}
