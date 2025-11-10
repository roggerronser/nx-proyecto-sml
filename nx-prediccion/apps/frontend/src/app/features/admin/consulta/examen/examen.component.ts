import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, Input, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Examen, ExamenService } from 'apps/frontend/src/app/core/services/examen.service';
import { Pdf, PdfService } from 'apps/frontend/src/app/core/services/pdf.service';
import { ExamenEditAddComponent } from './examen-edit-add/examen-edit-add.component';
import { AlertaComponent } from 'apps/frontend/src/app/shared/components/alerta/alerta.component';

@Component({
  selector: 'app-examen',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule, MatDialogModule],
  templateUrl: './examen.component.html',
  styleUrls: ['./examen.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExamenComponent implements OnInit {
  @Input() idConsulta!: number;

  examenes = signal<Examen[]>([]);
  pdfsPorExamen = signal<Record<number, Pdf[]>>({});

  constructor(
    private examenService: ExamenService,
    private pdfService: PdfService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarExamenes();
  }

  private cargarExamenes() {
    this.examenService.getAll().subscribe(exs => {
      const exFiltrados = exs.filter(e => e.id_consulta === this.idConsulta);
      this.examenes.set(exFiltrados);

      // cargar pdfs por examen
      exFiltrados.forEach(ex => {
        this.pdfService.getPdfsByExam(ex.id_examen).subscribe(pdfs => {
          this.pdfsPorExamen.update(prev => ({ ...prev, [ex.id_examen]: pdfs }));
        });
      });
    });
  }

  /** ➕ Agregar examen */
  agregar() {
    const dialogRef = this.dialog.open(ExamenEditAddComponent, {
      width: '600px',
      data: { id_consulta: this.idConsulta }
    });

    dialogRef.afterClosed().subscribe((guardado) => {
      if (guardado) this.cargarExamenes();
    });
  }

  /** ✏️ Editar examen */
  editar(examen: Examen) {
    const dialogRef = this.dialog.open(ExamenEditAddComponent, {
      width: '600px',
      data: { examen, id_consulta: this.idConsulta }
    });

    dialogRef.afterClosed().subscribe((guardado) => {
      if (guardado) this.cargarExamenes();
    });
  }

  /** 🗑️ Eliminar examen */
  eliminar(id: number) {
    const confirmRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: '¿Está seguro de eliminar este examen?' }
    });

    confirmRef.afterClosed().subscribe((confirmado: boolean) => {
      if (confirmado) {
        this.examenService.delete(id);
        this.cargarExamenes();
      }
    });
  }

  /** 👁️ Ver PDF */
  verPdf(pdf: string) {
    if (!pdf) return;
    window.open(`/assets/pdf/${pdf}`, '_blank');
  }

  /** ⬇️ Descargar PDF */
  descargarPdf(pdf: string) {
    if (!pdf) return;

    const confirmRef = this.dialog.open(AlertaComponent, {
      data: { mensaje: `¿Desea descargar el archivo "${pdf}"?` },
    });

    confirmRef.afterClosed().subscribe((confirmado: boolean) => {
      if (confirmado) {
        const link = document.createElement('a');
        link.href = `/assets/pdf/${pdf}`;
        link.download = pdf;
        link.click();
      }
    });
  }

  /** 📎 Agregar PDF a un examen existente */
  agregarPdf(examen: Examen, event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      Array.from(input.files).forEach(file => {
        this.pdfService.addPdf(file.name, examen.id_examen).subscribe(() => {
          this.pdfService.getPdfsByExam(examen.id_examen).subscribe(pdfs => {
            this.pdfsPorExamen.update(prev => ({ ...prev, [examen.id_examen]: pdfs }));
          });
        });
      });
      input.value = ''; // limpiar input
    }
  }
}
