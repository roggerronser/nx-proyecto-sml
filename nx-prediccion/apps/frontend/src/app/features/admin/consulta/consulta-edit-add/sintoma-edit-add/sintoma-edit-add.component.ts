import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Sintoma } from 'apps/frontend/src/app/core/services/sintoma.service';

@Component({
  selector: 'app-sintoma-edit-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './sintoma-edit-add.component.html',
  styleUrls: ['./sintoma-edit-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SintomaEditAddComponent {
  private dialogRef = inject(MatDialogRef<SintomaEditAddComponent>);
  private fb = inject(FormBuilder);

  form: FormGroup;
  modoEditar = false;

  constructor(@Inject(MAT_DIALOG_DATA) public data: Sintoma | null) {
    this.modoEditar = !!data;

    this.form = this.fb.group({
      id_sintoma: [data?.id_sintoma || null],
      sintoma: [data?.sintoma || '', Validators.required]
    });
  }

  guardar(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  cancelar(): void {
    this.dialogRef.close(null);
  }
}
