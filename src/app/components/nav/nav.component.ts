import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowManagerService } from '../../services/window-manager.service';

/**
 * Barra de navegación principal del portafolio.
 * - En escritorio: barra fija horizontal completa.
 * - En móvil/tablet (`<= 1024px`): barra compacta fija con botón hamburguesa accesible.
 * - Al navegar a una sección, restaura automáticamente la ventana si estaba minimizada o cerrada.
 */
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  private readonly windowManager = inject(WindowManagerService);

  /** Controla la visibilidad del modal de selección de idioma del CV. */
  showCvModal = false;

  /** Controla la apertura del menú desplegable en pantallas móviles (`<= 1024px`). */
  mobileMenuOpen = false;

  /** Cierra el menú móvil o el modal de CV al presionar la tecla Escape. */
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.mobileMenuOpen = false;
    this.showCvModal = false;
  }

  /** Alterna el estado abierto/cerrado del menú hamburguesa en móvil. */
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  /** Cierra el menú hamburguesa móvil. */
  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  /**
   * Navega suavemente hacia una sección del portafolio sin provocar
   * conflictos con el router de Angular. Si la sección corresponde a una
   * ventana cerrada o minimizada, la restaura automáticamente antes de scrollear.
   *
   * @param sectionId Identificador del elemento destino en el DOM.
   * @param event Evento de clic para cancelar la navegación por hash nativa.
   */
  scrollToSection(sectionId: string, event: Event): void {
    event.preventDefault();
    this.closeMobileMenu();
    this.windowManager.restore(sectionId);
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  }

  /** Abre el modal para elegir el idioma del CV y cierra el menú móvil si estaba abierto. */
  openCvModal(): void {
    this.closeMobileMenu();
    this.showCvModal = true;
  }

  /** Cierra el modal de descarga de CV. */
  closeCvModal(): void {
    this.showCvModal = false;
  }

  /**
   * Dispara la descarga directa del CV en PDF según el idioma elegido.
   *
   * @param lang `'es'` para español o `'en'` para inglés.
   */
  downloadCv(lang: 'es' | 'en'): void {
    const url = lang === 'es'
      ? './assets/docs/richardCVEsp.pdf'
      : './assets/docs/richardCVEng.pdf';

    const link = document.createElement('a');
    link.href = url;
    link.download = lang === 'es' ? 'CV_Richard_Lopez_ES.pdf' : 'CV_Richard_Lopez_EN.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();

    this.closeCvModal();
  }
}
