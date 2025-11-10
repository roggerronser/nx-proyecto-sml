import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TipoVacuna, TipoVacunaService } from 'apps/frontend/src/app/core/services/tipo-vacuna.service';


@Component({
  selector: 'app-tipo-vacuna',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
  ],
  templateUrl: './tipo-vacuna.component.html',
  styleUrls: ['./tipo-vacuna.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TipoVacunaComponent implements OnInit {
  tiposVacuna = signal<TipoVacuna[]>([]);
  nuevoTipoValue: string = '';
  modo: 'add' | 'edit' = 'add';
  tipoEditar?: TipoVacuna;

  constructor(
    private tipoVacunaService: TipoVacunaService,
    public dialogRef: MatDialogRef<TipoVacunaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { tipo?: TipoVacuna }
  ) {}

  ngOnInit(): void {
    this.tipoVacunaService.getAll().subscribe(t => this.tiposVacuna.set(t));

    if (this.data?.tipo) {
      this.modo = 'edit';
      this.tipoEditar = { ...this.data.tipo };
      this.nuevoTipoValue = this.tipoEditar.tipo_vacuna;
    }
  }

  guardar() {
    const nombre = this.nuevoTipoValue.trim();
    if (!nombre) return;

    if (this.modo === 'add') {
      const nuevo: TipoVacuna = {
        id_tipo_vacuna: this.tiposVacuna().length + 1,
        tipo_vacuna: nombre,
      };
      this.tiposVacuna.update(ts => [...ts, nuevo]);
      this.dialogRef.close(nuevo); // Devuelve el nuevo tipo
    } else if (this.tipoEditar) {
      this.tipoEditar.tipo_vacuna = nombre;
      this.dialogRef.close(this.tipoEditar); // Devuelve el tipo editado
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}
