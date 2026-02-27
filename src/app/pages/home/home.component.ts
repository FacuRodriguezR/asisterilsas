import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { SeoService } from '../../seo.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {

  constructor(private seo: SeoService) { }

  ngOnInit() {
    this.seo.generateTags({
      title: 'Esterilización de Material Quirúrgico en Mendoza',
      description: 'Asisteril S.A.S.: Especialistas en esterilización por vapor, ETO y plasma. Garantizamos trazabilidad y seguridad biológica.',
      keywords: 'esterilización mendoza, productos médicos, asisteril, seguridad hospitalaria'
    });
  }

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
