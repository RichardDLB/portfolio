import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalWindowComponent } from '../terminal-window/terminal-window.component';

/**
 * Modelo de datos para cada carrera formal (terciario / universitario).
 */
interface EstudioItem {
  title: string;
  institution: string;
  duration: string;
  description: string;
}

/**
 * Sección de formación académica formal (Tecnicatura y Licenciatura)
 * dentro de `<app-terminal-window>`. Las certificaciones y cursos se
 * muestran por separado en `<app-certificaciones>`.
 */
@Component({
  selector: 'app-estudios',
  standalone: true,
  imports: [CommonModule, TerminalWindowComponent],
  templateUrl: './estudios.component.html',
  styleUrls: ['./estudios.component.css']
})
export class EstudiosComponent {
  /** Índice activo del carrusel de estudios. */
  currentIndex = 0;

  /** Carreras formales (terciario y universitario). */
  carouselItemsEstudio: EstudioItem[] = [
    {
      title: 'Tecnicatura Superior en Desarrollo de Software',
      institution: 'Instituto de Formación Técnico Superior IFTS N°18 (CABA)',
      duration: '2024 – En curso · Último año (6 materias restantes)',
      description:
        'Formación orientada al diseño detallado, construcción, verificación unitaria, depuración, optimización y mantenimiento de sistemas de software, bases de datos, análisis de requerimientos y modelado de sistemas (UML).'
    },
    {
      title: 'Licenciatura en Comunicación Social y Periodismo',
      institution: 'Universidad del Quindío, Armenia, Colombia',
      duration: 'Finalizado · 2012',
      description:
        'Licenciado en Comunicación Social y Periodismo, con énfasis en comunicación organizacional. Gestión estratégica de comunicación, manejo de medios y relaciones públicas en entornos corporativos e institucionales.'
    }
  ];

  /**
   * Avanza o retrocede en el carrusel de estudios de forma circular.
   *
   * @param direction `-1` para el elemento anterior, `1` para el siguiente.
   */
  moveCarousel(direction: number): void {
    const total = this.carouselItemsEstudio.length;
    this.currentIndex = (this.currentIndex + direction + total) % total;
  }
}
