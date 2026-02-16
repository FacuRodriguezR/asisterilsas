import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {

  isMenuOpen: boolean = false;

  // Método para alternar el menú
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Escucha el cambio de tamaño de pantalla
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    // Si la pantalla es mayor a 768px (md en Tailwind), cerramos el menú móvil
    if (event.target.innerWidth >= 768) {
      this.isMenuOpen = false;
    }
  }



}
