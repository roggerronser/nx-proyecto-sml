import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ClienteService, Cliente } from 'apps/frontend/src/app/core/services/cliente.service';
import { ConsultaService, Consulta } from 'apps/frontend/src/app/core/services/consulta.service';
import { PacienteService, Paciente } from 'apps/frontend/src/app/core/services/paciente.service';
import { SintomaService, Sintoma } from 'apps/frontend/src/app/core/services/sintoma.service';
import { AlertaComponent } from 'apps/frontend/src/app/shared/components/alerta/alerta.component';
import { SintomaEditAddComponent } from './sintoma-edit-add/sintoma-edit-add.component';

@Component({
  selector: 'app-consulta-edit-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './consulta-edit-add.component.html',
  styleUrls: ['./consulta-edit-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsultaEditAddComponent implements OnInit {
  private clienteService = inject(ClienteService);
  private pacienteService = inject(PacienteService);
  private consultaService = inject(ConsultaService);
  private sintomaService = inject(SintomaService);
  private dialogRef = inject(MatDialogRef<ConsultaEditAddComponent>);
  private dialog = inject(MatDialog);
  private fb = inject(FormBuilder);

  constructor(@Inject(MAT_DIALOG_DATA) public data: Consulta | null) {}

  form!: FormGroup;
  clientes: Cliente[] = [];
  pacientes: Paciente[] = [];
  sintomas: Sintoma[] = [];
  modoEditar = false;

  ngOnInit(): void {
    this.cargarDatosBase();
    this.configurarFormulario();
  }

  private cargarDatosBase(): void {
    this.clienteService.getAll().subscribe(c => (this.clientes = c));
    this.sintomaService.getSintomas().subscribe(s => (this.sintomas = s));
  }

  private configurarFormulario(): void {
    this.form = this.fb.group({
      id_consulta: [null],
      id_cliente: [null, Validators.required],
      id_paciente: [null, Validators.required],
      fecha_consulta: ['', Validators.required],
      estado_consulta: [0, Validators.required],
      edad: ['', Validators.required],
      temperatura: ['', Validators.required],
      fc: ['', Validators.required],
      fr: ['', Validators.required],
      hidratacion: ['', Validators.required],
      mucosas: ['', Validators.required],
      tiempo_relleno_capilar: ['', Validators.required],
      spo2: ['', Validators.required],
      glucosa: ['', Validators.required],
      presion_arterial: ['', Validators.required],
      anamnesis: ['', Validators.required],
      caracteristica: ['', Validators.required],
      id_sintoma: [[], Validators.required],
      otros: ['']
    });

    if (this.data) {
      this.modoEditar = true;
      this.form.patchValue(this.data);
      this.pacienteService.getById(this.data.id_paciente).subscribe(paciente => {
        if (paciente) {
          this.form.patchValue({ id_cliente: paciente.id_cliente });
          this.cargarPacientes(paciente.id_cliente);
        }
      });
    }

    this.form.get('id_cliente')?.valueChanges.subscribe(clienteId => {
      if (clienteId) this.cargarPacientes(clienteId);
      else this.pacientes = [];
    });
  }

  private cargarPacientes(clienteId: number): void {
    this.pacienteService.getAll().subscribe(p => {
      this.pacientes = p.filter(pa => pa.id_cliente === clienteId);
      if (this.data?.id_paciente) {
        const pertenece = this.pacientes.some(pa => pa.id_paciente === this.data!.id_paciente);
        if (pertenece) {
          this.form.patchValue({ id_paciente: this.data!.id_paciente });
        }
      }
    });
  }

  crearSintoma(): void {
    const dialogRef = this.dialog.open(SintomaEditAddComponent, { width: '400px', data: null });
    dialogRef.afterClosed().subscribe((nuevo: Sintoma | null) => {
      if (nuevo) {
        nuevo.id_sintoma = this.sintomas.length + 1;
        this.sintomas.push(nuevo);
      }
    });
  }

  editarSintoma(s: Sintoma, event: Event): void {
    event.stopPropagation();
    const dialogRef = this.dialog.open(SintomaEditAddComponent, {
      width: '400px',
      data: { ...s }
    });

    dialogRef.afterClosed().subscribe((editado: Sintoma | null) => {
      if (editado) {
        const index = this.sintomas.findIndex(x => x.id_sintoma === s.id_sintoma);
        if (index !== -1) this.sintomas[index] = editado;
      }
    });
  }

  eliminarSintoma(s: Sintoma, event: Event): void {
    event.stopPropagation();
    const dialogRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: `¿Deseas eliminar el síntoma "${s.sintoma}"?`, tipo: 'confirmacion' }
    });

    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        this.sintomas = this.sintomas.filter(x => x.id_sintoma !== s.id_sintoma);
      }
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.dialog.open(AlertaComponent, {
        data: {
          titulo: 'Formulario incompleto',
          mensaje: 'Por favor, completa todos los campos requeridos antes de guardar.',
          tipo: 'advertencia'
        },
        width: '400px'
      });
      return; // ❌ No cierra ni guarda
    }

    const dialogRef = this.dialog.open(AlertaComponent, {
      data: {
        titulo: 'Confirmar acción',
        mensaje: this.modoEditar
          ? '¿Deseas actualizar esta consulta?'
          : '¿Deseas guardar esta nueva consulta?',
        tipo: 'confirmacion'
      },
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        const consulta: Consulta = this.form.value;
        delete (consulta as any).id_cliente;

        if (this.modoEditar) this.consultaService.update(consulta);
        else this.consultaService.add(consulta);

        this.dialogRef.close(true);
      }
    });
  }

  cancelar(): void {
    this.dialogRef.close(false);
  }
}
