import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  servicios = [
    {
      titulo: 'Esterilización por Vapor',
      descripcion: 'Procesos de alta presión y temperatura bajo normas internacionales de seguridad hospitalaria.',
      icono: 'M13 10V3L4 14h7v7l9-11h-7z',
      destacado: true
    },
    {
      titulo: 'Validación de Equipos',
      descripcion: 'Calibración y certificación de autoclaves y centrales de esterilización con informes técnicos.',
      icono: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      destacado: false
    },
    {
      titulo: 'Trazabilidad Digital',
      descripcion: 'Sistemas de seguimiento para cada lote, garantizando el control total de los insumos médicos.',
      icono: 'M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z',
      destacado: false
    },
    {
      titulo: 'Capacitación Técnica',
      descripcion: 'Entrenamiento especializado para personal de salud en el manejo de materiales estériles.',
      icono: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
      destacado: false
    }
  ];
}
