import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalWindowComponent } from '../terminal-window/terminal-window.component';

/**
 * Modelo de datos para cada formación académica o certificación.
 */
interface EstudioItem {
  title: string;
  institution: string;
  duration: string;
  description: string;
}

/**
 * Sección de formación académica y cursos técnicos presentada dentro de
 * una ventana interactiva estilo Símbolo del sistema (`<app-terminal-window>`).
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

  /** Listado ordenado de carreras y certificaciones técnicas. */
  carouselItemsEstudio: EstudioItem[] = [
    {
      title: 'Tecnicatura Superior en Desarrollo de Software',
      institution: 'Instituto de Formación Técnico Superior IFTS N°18 (CABA)',
      duration: 'Último año en curso',
      description:
        'Formación orientada al diseño detallado, construcción, verificación unitaria, depuración, optimización y mantenimiento de sistemas de software, bases de datos, análisis de requerimientos y modelado de sistemas (UML).'
    },
    {
      title: 'Licenciatura en Comunicación Social y Periodismo',
      institution: 'Universidad del Quindío, Armenia, Colombia',
      duration: 'Finalizado · 2012',
      description:
        'Licenciado en Comunicación Social y Periodismo, con énfasis en comunicación organizacional. Gestión estratégica de comunicación, manejo de medios y relaciones públicas en entornos corporativos e institucionales.'
    },
    {
      title: 'JavaScript Essentials 1 (JSE)',
      institution: 'Cisco Networking Academy®',
      duration: 'Finalizado · 2024',
      description:
        'Formación en fundamentos de JavaScript, estructuras de datos, funciones y lógica de programación orientada al desarrollo web moderno.'
    },
    {
      title: 'Full Stack Java',
      institution: 'Codo a Codo 4.0 (GCBA)',
      duration: 'Finalizado · 2023',
      description:
        'Desarrollo web Full Stack con Java, bases de datos relacionales y buenas prácticas para el diseño e implementación de aplicaciones web.'
    },
    {
      title: 'IT Bootcamp Diseño Web',
      institution: 'Alkemy',
      duration: 'Finalizado · 2023',
      description:
        'Entrenamiento práctico en maquetación y diseño web responsivo con foco en usabilidad, experiencia de usuario y trabajo colaborativo.'
    },
    {
      title: 'Desarrollador Web Full Stack Junior',
      institution: 'Argentina Programa 4.0 · CESSI',
      duration: 'Finalizado · Enero 2022 - Abril 2023',
      description:
        'Programa orientado a construir aplicaciones web completas, desde la interfaz de usuario hasta la base de datos. Tecnologías utilizadas: HTML5, CSS3, Bootstrap, JavaScript, TypeScript, Angular, Java, Spring Boot, MySQL, Git, Render y Firebase.'
    },
    {
      title: 'Trayecto Formativo Programador Java',
      institution: 'SMATA N°8 (CABA)',
      duration: 'Finalizado · Agosto 2022 - Julio 2023',
      description:
        'Formación en programación orientada a objetos con Java y bases de datos MySQL para el desarrollo de aplicaciones, sitios web y soluciones de software.'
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
