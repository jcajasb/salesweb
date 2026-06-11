import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transcriptions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Transcripciones</h1>
      <p>Listado de transcripciones generadas automáticamente.</p>
      <div class="card" *ngFor="let t of transcriptionsList">
        <strong>{{ t.id }}</strong> - {{ t.date }}
        <p>{{ t.text }}</p>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    h1 { color: #1e2a3a; }
    .card { background: white; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }
  `]
})
export class TranscriptionsComponent {
  transcriptionsList = [
    { id: 'VENT-001', date: '08/05/2025', text: 'Cliente acepta plan fibra 100 Mbps...' }
  ];
}