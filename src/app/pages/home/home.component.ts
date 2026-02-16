import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {

servicios = [
    {
      id: 1,
      nombre: 'Calor Húmedo',
      descripcion: 'Esterilización por vapor en autoclaves de alta gama con ciclos validados constantemente.'
    },
    {
      id: 2,
      nombre: 'Baja Temperatura',
      descripcion: 'Procesamiento mediante Peróxido de Hidrógeno para materiales sensibles y tecnología robótica.'
    },
    {
      id: 3,
      nombre: 'Logística Estéril',
      descripcion: 'Recolección y entrega con vehículos climatizados y contenedores de alta seguridad.'
    }
  ];

 }
