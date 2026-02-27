import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Asegúrate de importar CommonModule para el @for
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-services',
  standalone: true, // Asumo que es standalone por la estructura
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent implements OnInit {
  constructor(private seo: SeoService) { }

  ngOnInit() {
    this.seo.generateTags({
      title: 'Servicios de Esterilización: ETO, Vapor y Plasma',
      description: 'Conocé nuestros métodos: Óxido de Etileno (ETO) para termosensibles, vapor de alta eficacia y tecnología de plasma de peróxido.',
      keywords: 'oxido de etileno, esterilizacion por vapor, plasma de peroxido, instrumental quirurgico'
    });
  }
  servicios = [
    {
      titulo: 'Esterilización por Vapor',
      descripcion: 'Método de alta eficacia para instrumental resistente al calor. Proceso seguro con monitoreo permanente de parámetros críticos.',
      icono: 'M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z',
      destacado: false
    },
    {
      titulo: 'Óxido de Etileno (ETO)',
      descripcion: 'Esterilización profunda a baja temperatura. Ideal para dispositivos termosensibles o de geometría compleja.',
      icono: 'M9.75 3.104v1.244c0 .462.202.9.553 1.2l1.494 1.278c.35.3.553.738.553 1.2v1.244m4.5 0V8.026c0-.462-.202-.9-.553-1.2l-1.494-1.278c-.35-.3-.553-.738-.553-1.2V3.104m-12 11.492c0-1.536.677-3.007 1.875-4.022v-2.116c0-.663.537-1.2 1.2-1.2h12.6c.663 0 1.2.537 1.2 1.2v2.116c1.198 1.015 1.875 2.486 1.875 4.022z',
      destacado: true
    },
    {
      titulo: 'Plasma de Peróxido',
      descripcion: 'Tecnología de vanguardia, rápida y eficiente. Especialmente diseñada para instrumental delicado y equipos biomédicos.',
      icono: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
      destacado: false
    },
    {
      titulo: 'Calidad y Trazabilidad',
      descripcion: 'Validación de ciclos, controles biológicos/químicos y registros documentados bajo estrictas normativas sanitarias.',
      icono: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      destacado: false
    }
  ];
}