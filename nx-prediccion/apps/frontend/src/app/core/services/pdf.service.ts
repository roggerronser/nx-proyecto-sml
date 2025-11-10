import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Pdf {
  id_pdf: number;
  pdf: string;
  id_examen: number;
}

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  private pdfs: Pdf[] = [
    { id_pdf: 1, pdf: 'examen1.pdf', id_examen: 1 },
    { id_pdf: 2, pdf: 'examen2.pdf', id_examen: 1 },
    { id_pdf: 3, pdf: 'examen3.pdf', id_examen: 2 },
    { id_pdf: 4, pdf: 'examen4.pdf', id_examen: 2 },
    { id_pdf: 5, pdf: 'examen5.pdf', id_examen: 1 }
  ];
  private nextId = 6;

  addPdf(pdfFileName: string, id_examen: number): Observable<Pdf> {
    const nuevoPdf: Pdf = {
      id_pdf: this.nextId++,
      pdf: pdfFileName,
      id_examen: id_examen,
    };
    
    this.pdfs.push(nuevoPdf);
    return of(nuevoPdf);
  }

  getAllPdfs(): Observable<Pdf[]> {
    return of(this.pdfs);
  }

  getPdfsByExam(id_examen: number): Observable<Pdf[]> {
    return of(this.pdfs.filter(pdf => pdf.id_examen === id_examen));
  }
}
