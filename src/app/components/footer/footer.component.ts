import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  anioActual: number = new Date().getFullYear();

  servicios = [
    'Esterilización a Vapor',
    'Validación de Procesos',
    'Venta de Insumos',
    'Consultoría Técnica'
  ];

  redes = [
    { nombre: 'LinkedIn', url: '#', icono: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' },
    { nombre: 'Instagram', url: '#', icono: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10.5 4.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM12 7a5 5 0 100 10 5 5 0 000-10z' }
  ];
}
