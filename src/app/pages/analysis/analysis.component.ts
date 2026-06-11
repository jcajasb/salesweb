import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analysis',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Análisis de llamadas</h1>
      <p>Resultados del análisis semántico realizado por IA.</p>
      <div class="card">
        <h3>Plan detectado: Fibra 300 Mbps</h3>
        <p>Precio mensual: S/ 89.90</p>
        <p>Consentimiento: Sí</p>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    h1 { color: #1e2a3a; }
    .card { background: white; border-radius: 8px; padding: 1rem; }
  `]
})
export class AnalysisComponent {}