import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutUsComponent implements OnInit {
  // Inicializamos vacío para que el cambio de estado sea notable para Angular
  valores: any[] = [];

  constructor(
    private seo: SeoService,
    private cdRef: ChangeDetectorRef
  ) { }

  ngOnInit() {
    // 1. Configuración de SEO
    this.seo.generateTags({
      title: 'Sobre Nosotros | Compromiso con la Seguridad Sanitaria',
      description: 'En Asisteril garantizamos la máxima seguridad biológica bajo normativas del Ministerio de Salud. Conocé nuestros valores y procesos.',
      keywords: 'responsabilidad sanitaria, trazabilidad medica, empresa esterilizacion mendoza'
    });

    // 2. Cargamos los datos forzando una nueva referencia (spread operator)
    // Esto asegura que OnPush detecte que "valores" es un objeto nuevo
    this.cargarValores();

    // 3. Forzamos la detección de cambios inmediata para SSR y navegación SPA
    this.cdRef.detectChanges();
  }

  private cargarValores() {
    this.valores = [
      {
        titulo: 'Responsabilidad Sanitaria',
        descripcion: 'Garantizamos la máxima seguridad biológica mediante procesos validados y trazables bajo normativas del Ministerio de Salud.',
        icono: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      },
      {
        titulo: 'Confianza y Transparencia',
        descripcion: 'Auditamos cada etapa de nuestra cadena de valor, asegurando total visibilidad y ética en el manejo de los productos médicos.',
        icono: 'M2.036 12.322a1.012 1.012 0 010-.644C3.412 8.546 7.378 6 12 6c4.622 0 8.588 2.546 9.964 5.678a1.012 1.012 0 010 .644C20.588 15.454 16.622 18 12 18c-4.622 0-8.588-2.546-9.964-5.678z M15 12a3 3 0 11-6 0 3 3 0 016 0z'
      },
      {
        titulo: 'Compromiso con la Vida',
        descripcion: 'Entendemos que detrás de cada dispositivo esterilizado hay un paciente; su bienestar es el motor de nuestra excelencia.',
        icono: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z'
      },
      {
        titulo: 'Innovación y Mejora Continua',
        descripcion: 'Invertimos en tecnología de vanguardia y capacitación técnica para optimizar la eficiencia y seguridad en cada ciclo.',
        icono: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99'
      }
    ];
  }
}