import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Reportes</h1>
      <p>Dashboards y estadísticas de calidad de ventas.</p>
      <div class="card">Reporte mensual: 95% de ventas conformes.</div>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    .card { background: white; border-radius: 8px; padding: 1rem; }
  `]
})
export class ReportsComponent {}