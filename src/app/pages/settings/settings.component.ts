import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <h1>Configuración</h1>
      <p>Parámetros del sistema, criterios de evaluación, etc.</p>
      <div class="card">
        <label>Umbral de similitud: <input type="number" [(ngModel)]="similarityThreshold"></label>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    .card { background: white; border-radius: 8px; padding: 1rem; }
  `]
})
export class SettingsComponent {
  similarityThreshold: number = 90;
}