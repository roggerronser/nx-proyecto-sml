import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { PacienteService, Paciente } from '../../../core/services/paciente.service';
import { ConsultaService, Consulta } from '../../../core/services/consulta.service';
import { SintomaService, Sintoma } from '../../../core/services/sintoma.service';
import { ExamenComponent } from './examen/examen.component';
import { ResultadoComponent } from './resultado/resultado.component';
import { ConsultaEditAddComponent } from './consulta-edit-add/consulta-edit-add.component';
import { AlertaComponent } from '../../../shared/components/alerta/alerta.component';

@Component({
  selector: 'app-consulta',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    ExamenComponent,
    ResultadoComponent,
    AlertaComponent,
    ConsultaEditAddComponent,
  ],
  templateUrl: './consulta.component.html',
  styleUrls: ['./consulta.component.scss'],
})
export class ConsultaComponent implements OnInit {
  @Input() consultasExternas?: Consulta[];

  private consultaService = inject(ConsultaService);
  private pacienteService = inject(PacienteService);
  private sintomaService = inject(SintomaService);
  private dialog = inject(MatDialog);

  consultas = signal<Consulta[]>([]);
  pacientes = signal<Paciente[]>([]);
  sintomas = signal<Sintoma[]>([]);
  filtro = signal<string>('');
  expandedConsulta = signal<Consulta | null>(null);

  columnsToDisplay = ['paciente', 'fecha', 'estado',  'acciones'];

  ngOnInit(): void {
    this.pacienteService.getAll().subscribe(p => this.pacientes.set(p));
    this.sintomaService.getSintomas().subscribe(s => this.sintomas.set(s));
    this.consultaService.getAll().subscribe(c => this.consultas.set(c));
  }

  pacienteNombre(id: number): string {
    return this.pacientes().find(p => p.id_paciente === id)?.paciente || 'Desconocido';
  }

  sintomaNombre(id: number | number[]): string {
    if (Array.isArray(id)) {
      return id.map(i => this.sintomas().find(s => s.id_sintoma === i)?.sintoma || 'Desconocido').join(', ');
    }
    return this.sintomas().find(s => s.id_sintoma === id)?.sintoma || 'Desconocido';
  }

  consultasFiltradas() {
    const text = this.filtro().toLowerCase();
  
    // Usa las consultas externas si fueron pasadas por Input; si no, usa las locales
    const baseConsultas = this.consultasExternas ?? this.consultas();
  
    return baseConsultas.filter(c => {
      const paciente = this.pacienteNombre(c.id_paciente).toLowerCase();
      return (
        paciente.includes(text) ||
        c.anamnesis.toLowerCase().includes(text)
      );
    });
  }

  toggleExpand(c: Consulta) {
    this.expandedConsulta.set(this.expandedConsulta() === c ? null : c);
  }

  isExpanded(c: Consulta): boolean {
    return this.expandedConsulta() === c;
  }

  toggleEstado(c: Consulta) {
    const dialogRef = this.dialog.open(AlertaComponent, {
      width: '400px',
      data: { mensaje: `¿Deseas cambiar el estado de la consulta de ${this.pacienteNombre(c.id_paciente)}?` },
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) {
        c.estado_consulta = c.estado_consulta === 1 ? 0 : 1;
        this.consultaService.update(c);
      }
    });
  }

  eliminarConsulta(id: number) {
    const dialogRef = this.dialog.open(AlertaComponent, {
      width: '400px',
      data: { mensaje: '¿Seguro que deseas eliminar esta consulta?' },
    });

    dialogRef.afterClosed().subscribe(confirm => {
      if (confirm) {
        this.consultaService.delete(id);
        this.consultas.set(this.consultas().filter(c => c.id_consulta !== id));
      }
    });
  }

  abrirFormulario() {
    const dialogRef = this.dialog.open(ConsultaEditAddComponent, { width: '600px', data: null });
    dialogRef.afterClosed().subscribe(() => this.recargarConsultas());
  }

  editarConsulta(c: Consulta) {
    const dialogRef = this.dialog.open(ConsultaEditAddComponent, { width: '600px', data: c });
    dialogRef.afterClosed().subscribe(() => this.recargarConsultas());
  }

  private recargarConsultas() {
    this.consultaService.getAll().subscribe(c => this.consultas.set(c));
  }
}
