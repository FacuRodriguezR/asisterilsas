import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SeoService {

  constructor(private titleService: Title, private meta: Meta) { }

  generateTags(config: { title: string, description: string, keywords: string }) {
    // Título de la página
    this.titleService.setTitle(`${config.title} | Asisteril`);

    // Metadatos básicos
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ name: 'keywords', content: config.keywords });

    // Open Graph (Redes sociales)
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
  }
}