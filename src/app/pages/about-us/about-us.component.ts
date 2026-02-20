import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about-us',
  imports: [],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutUsComponent {

  valores = [
    {
      titulo: 'Excelencia',
      descripcion: 'Cumplimos con los más rigurosos estándares internacionales de esterilización.',
      icono: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
      titulo: 'Seguridad',
      descripcion: 'La seguridad del paciente y del personal médico es nuestra prioridad absoluta.',
      icono: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751A11.959 11.959 0 0112 2.714z'
    },
    {
      titulo: 'Innovación',
      descripcion: 'Tecnología de vanguardia para procesos de esterilización eficientes.',
      icono: 'M13 10V3L4 14h7v7l9-11h-7z'
    }
  ];

}
