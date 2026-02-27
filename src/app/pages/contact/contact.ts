import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {

  constructor(private seo: SeoService) { }

  ngOnInit() {
    this.seo.generateTags({
      title: 'Contacto y Presupuestos',
      description: 'Solicitá presupuesto para esterilización de instrumental y logística estéril en Mendoza. Atención personalizada para clínicas.',
      keywords: 'contacto asisteril, presupuesto esterilizacion, servicios medicos mendoza'
    });
  }

  trackClick(medio: string) {
    console.log(`Usuario contactando por: ${medio}`);
  }


}
