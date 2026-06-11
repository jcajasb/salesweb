import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-validations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Validaciones</h1>
      <p>Estado de cada venta procesada.</p>
      <table class="table">
        <tr><th>ID Venta</th><th>Estado</th><th>Fecha</th></tr>
        <tr *ngFor="let v of validationsList"><td>{{ v.id }}</td><td>{{ v.status }}</td><td>{{ v.date }}</td></tr>
      </table>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    .table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #0d3b6e; color: white; }
  `]
})
export class ValidationsComponent {
  validationsList = [
    { id: 'VENT-001', status: 'Conforme', date: '08/05/2025' },
    { id: 'VENT-002', status: 'Inconsistente', date: '09/05/2025' }
  ];
}