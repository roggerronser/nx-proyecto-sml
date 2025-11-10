import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { Paciente, PacienteService } from 'apps/frontend/src/app/core/services/paciente.service';
import { TipoVacuna, TipoVacunaService } from 'apps/frontend/src/app/core/services/tipo-vacuna.service';
import { Vacuna, VacunaService } from 'apps/frontend/src/app/core/services/vacuna.service';
import { Cliente, ClienteService } from 'apps/frontend/src/app/core/services/cliente.service';
import { AlertaComponent } from 'apps/frontend/src/app/shared/components/alerta/alerta.component';
import { TipoVacunaComponent } from './tipo-vacuna/tipo-vacuna.component';

@Component({
  selector: 'app-vacuna-edit-add',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: 'es-PE' }],
  templateUrl: './vacuna-edit-add.component.html',
  styleUrls: ['./vacuna-edit-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VacunaEditAddComponent implements OnInit {
  vacuna: Vacuna = {
    id_vacuna: 0,
    temperatura_vacuna: '',
    fc_vacuna: '',
    fr_vacuna: '',
    mucosa_vacuna: '',
    aplicacion_vacuna: '',
    fecha_vacuna: new Date(),
    proxima_vacuna: new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000),
    estado_vacuna: 0,
    id_tipo_vacuna: [],
    id_paciente: 0,
  };

  modo: 'add' | 'edit' = 'add';
  tiposVacuna = signal<TipoVacuna[]>([]);
  pacientes: Paciente[] = [];
  pacientesFiltrados: Paciente[] = [];
  clientes: Cliente[] = [];
  clienteSeleccionado: number | null = null;
  aplicacionesDisponibles: string[] = [];

  constructor(
    private vacunaService: VacunaService,
    private tipoVacunaService: TipoVacunaService,
    private pacienteService: PacienteService,
    private clienteService: ClienteService,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<VacunaEditAddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { vacuna?: Vacuna }
  ) {}

  ngOnInit(): void {
    this.tipoVacunaService.getAll().subscribe(t => this.tiposVacuna.set(t));
    this.pacienteService.getAll().subscribe(p => (this.pacientes = p));
    this.clienteService.getAll().subscribe(c => (this.clientes = c));

    if (this.data?.vacuna) {
      this.modo = 'edit';
      this.vacuna = {
        ...structuredClone(this.data.vacuna),
        fecha_vacuna: new Date(this.data.vacuna.fecha_vacuna),
        proxima_vacuna: new Date(this.data.vacuna.proxima_vacuna),
      };

      const paciente = this.pacientes.find(p => p.id_paciente === this.vacuna.id_paciente);
      if (paciente) {
        this.clienteSeleccionado = paciente.id_cliente;
        this.filtrarPacientesPorCliente(paciente.id_cliente);
      }
    }
  }

  filtrarPacientesPorCliente(idCliente: number): void {
    this.clienteSeleccionado = idCliente;
    this.pacientesFiltrados = this.pacientes.filter(p => p.id_cliente === idCliente);
    if (!this.pacientesFiltrados.some(p => p.id_paciente === this.vacuna.id_paciente)) {
      this.vacuna.id_paciente = 0;
    }
    this.actualizarAplicacionesPorEspecie();
  }

  abrirAgregarNuevoTipo() {
    const dialogRef = this.dialog.open(TipoVacunaComponent, { width: '400px', data: { tipo: null } });
    dialogRef.afterClosed().subscribe((resultado: TipoVacuna | undefined) => {
      if (!resultado) return;
      if (!this.tiposVacuna().some(t => t.id_tipo_vacuna === resultado.id_tipo_vacuna)) {
        this.tiposVacuna.update(ts => [...ts, resultado]);
      }
      if (!this.vacuna.id_tipo_vacuna.includes(resultado.id_tipo_vacuna)) {
        this.vacuna.id_tipo_vacuna.push(resultado.id_tipo_vacuna);
      }
    });
  }

  editarTipo(tipo: TipoVacuna) {
    const dialogRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: `Ingresa el nuevo nombre para "${tipo.tipo_vacuna}"` },
    });
    dialogRef.afterClosed().subscribe(nuevoNombre => {
      if (!nuevoNombre) return;
      this.tiposVacuna.update(ts =>
        ts.map(t => (t.id_tipo_vacuna === tipo.id_tipo_vacuna ? { ...t, tipo_vacuna: nuevoNombre } : t))
      );
    });
  }

  eliminarTipo(tipo: TipoVacuna) {
    const dialogRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: `¿Deseas eliminar el tipo de vacuna "${tipo.tipo_vacuna}"?` },
    });
    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        this.tiposVacuna.update(ts => ts.filter(t => t.id_tipo_vacuna !== tipo.id_tipo_vacuna));
        const index = this.vacuna.id_tipo_vacuna.indexOf(tipo.id_tipo_vacuna);
        if (index >= 0) this.vacuna.id_tipo_vacuna.splice(index, 1);
      }
    });
  }

  guardarVacuna() {
    const dialogRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: `¿Deseas ${this.modo === 'add' ? 'registrar' : 'actualizar'} esta vacuna?` },
    });
    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        if (this.modo === 'add') this.vacunaService.add(this.vacuna);
        else this.vacunaService.update(this.vacuna);
        this.dialogRef.close(true);
      }
    });
  }

  actualizarTiposPorAplicacion() {
    const app = this.vacuna.aplicacion_vacuna;
    const todosLosTipos = this.tiposVacuna();
  
    const seleccionar = (nombres: string[]) => {
      this.vacuna.id_tipo_vacuna = todosLosTipos
        .filter(t => nombres.some(n => t.tipo_vacuna.toLowerCase().includes(n.toLowerCase())))
        .map(t => t.id_tipo_vacuna);
    };
  
    if (app === 'Puppy Plus') {
      seleccionar(['Distemper', 'Parvovirus']);
    } else if (app === 'Cuádruple') {
      seleccionar(['Distemper', 'Parvovirus', 'Hepatitis', 'Parainfluenza']);
    } else if (app === 'Quíntuple') {
      seleccionar(['Distemper', 'Parvovirus', 'Hepatitis', 'Parainfluenza', 'Leptospira']);
    } else if (app === 'Séxtuple') {
      seleccionar(['Distemper', 'Parvovirus', 'Hepatitis', 'Parainfluenza', 'Leptospira', 'Rabia']);
    } else if (app === 'Refuerzo anual') {
      seleccionar(['Distemper', 'Parvovirus', 'Hepatitis', 'Parainfluenza', 'Leptospira', 'Rabia']);
    } else if (app === 'Antirrábica') {
      this.vacuna.id_tipo_vacuna = [];
    } else {
      this.vacuna.id_tipo_vacuna = [];
    }
  }

  actualizarAplicacionesPorEspecie() {
    const paciente = this.pacientes.find(p => p.id_paciente === this.vacuna.id_paciente);
    if (!paciente) {
      this.aplicacionesDisponibles = [];
      return;
    }
  
    if (paciente.especie?.toLowerCase() === 'perro') {
      this.aplicacionesDisponibles = [
        'Puppy Plus',
        'Cuádruple',
        'Quíntuple',
        'Séxtuple',
        'Refuerzo anual',
        'Antirrábica',
      ];
    } else if (paciente.especie?.toLowerCase() === 'gato') {
      this.aplicacionesDisponibles = ['Triple felina', 'Leucemia', 'Antirrábica'];
    } else {
      this.aplicacionesDisponibles = [];
    }
  }
  

  cancelar() {
    this.dialogRef.close(false);
  }
}
