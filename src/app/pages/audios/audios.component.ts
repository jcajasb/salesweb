import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audios',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Lista de Audios</h1>
      <p>Aquí se mostrarán todos los audios cargados.</p>
      <ul>
        <li *ngFor="let audio of audiosList">{{ audio }}</li>
      </ul>
    </div>
  `,
  styles: [`
    .page { padding: 1rem; }
    h1 { color: #1e2a3a; margin-bottom: 1rem; }
    ul { list-style: none; padding: 0; }
    li { background: white; margin: 0.5rem 0; padding: 0.75rem; border-radius: 8px; }
  `]
})
export class AudiosComponent {
  audiosList = ['llamada_venta_000123.wav', 'llamada_venta_000456.mp3', 'llamada_venta_000789.m4a'];
}