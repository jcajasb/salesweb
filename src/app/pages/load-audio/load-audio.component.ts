import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SalesService, Sale } from '../../services/sales.service';

@Component({
  selector: 'app-load-audio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './load-audio.component.html',
  styleUrls: ['./load-audio.component.css']
})
export class LoadAudioComponent implements OnInit {
  saleId: string = '';
  sale!: Sale;

  // Datos para el card de metadatos
  audioFileName: string = '';
  audioFileSize: string = '';
  audioFileType: string = '';
  audioStatus: 'Pendiente' | 'Cargado' = 'Pendiente';

  // Archivo seleccionado
  selectedFile: File | null = null;
  uploadStatus: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private salesService: SalesService
  ) {}

  ngOnInit(): void {
    this.saleId = this.route.snapshot.paramMap.get('saleId') || '';
    if (this.saleId) {
      this.salesService.getSaleById(this.saleId).subscribe(sale => {
        if (sale) {
          this.sale = sale;
          // Si ya tiene audio cargado, mostrar estado
          if (sale.audioStatus === 'Cargado') {
            this.audioStatus = 'Cargado';
          }
        } else {
          // venta no encontrada, redirigir
          this.router.navigate(['/sales']);
        }
      });
    } else {
      this.router.navigate(['/sales']);
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.audioFileName = file.name;
      this.audioFileSize = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      this.audioFileType = file.type;
      this.uploadStatus = 'Archivo seleccionado. Listo para procesar.';
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file) {
      this.selectedFile = file;
      this.audioFileName = file.name;
      this.audioFileSize = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      this.audioFileType = file.type;
      this.uploadStatus = 'Archivo seleccionado. Listo para procesar.';
    }
  }

  processAudio(): void {
    if (!this.selectedFile) {
      this.uploadStatus = 'Por favor seleccione un archivo de audio.';
      return;
    }
    this.uploadStatus = 'Procesando audio...';
    // Simular procesamiento (llamada a API)
    setTimeout(() => {
      this.uploadStatus = 'Audio procesado correctamente.';
      this.audioStatus = 'Cargado';
      // Actualizar estado en el servicio
      this.salesService.updateAudioStatus(this.saleId, 'Cargado');
      // Opcional: mostrar mensaje de éxito y redirigir a la grilla después de unos segundos
      setTimeout(() => {
        this.router.navigate(['/sales']);
      }, 2000);
    }, 2000);
  }
}