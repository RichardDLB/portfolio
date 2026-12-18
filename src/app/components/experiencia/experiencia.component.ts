import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalWindowComponent } from '../terminal-window/terminal-window.component';

/**
 * Modelo de datos para cada experiencia laboral o proyecto para cliente.
 */
interface ExperienciaItem {
  title: string;
  institution: string;
  page: string;
  description: string;
}

/**
 * Sección de experiencia docente y trabajos web para clientes reales,
 * presentada dentro de `<app-terminal-window>` con navegación tipo carrusel.
 */
@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [CommonModule, TerminalWindowComponent],
  templateUrl: './experiencia.component.html',
  styleUrl: './experiencia.component.css'
})
export class ExperienciaComponent {
  /** Índice activo del carrusel de experiencia. */
  currentIndexExperiencia = 0;

  /** Listado de experiencias relevantes en orden cronológico/destacado. */
  carouselItemsExperiencia: ExperienciaItem[] = [
    {
      title: 'Workshop Leader · Taller de Programación',
      institution: 'TUMO Buenos Aires · Febrero - Diciembre',
      page: '',
      description:
        'A cargo de la enseñanza y acompañamiento de conceptos fundamentales de programación utilizando JavaScript y librerías creativas como Turtle.js y p5.js, guiando a estudiantes en la resolución de desafíos prácticos y el desarrollo de proyectos interactivos.'
    },
    {
      title: 'Landing Page Tintico',
      institution: 'Cafetería de especialidad Tintico · Palermo Soho, CABA',
      page: 'https://tinticocafeteria.github.io/Tintico/',
      description:
        'Sitio web multi-idioma (español, inglés y portugués) desarrollado con HTML5, CSS3, Bootstrap y JavaScript. Cuenta con menú interactivo por categorías, diseño responsivo optimizado para dispositivos móviles, gestión de versiones con Git y despliegue en GitHub Pages.'
    },
    {
      title: 'Landing Page El Ingeniero C&L',
      institution: 'Ferretería y materiales para la construcción · Armenia, Colombia',
      page: 'https://elingenierocyl.github.io/ferreteria/',
      description:
        'Plataforma comercial desarrollada con HTML5, CSS3, Bootstrap y JavaScript. Organizada por líneas de producto con cotizador prearmado a WhatsApp, diseño responsivo, redacción adaptada al mercado colombiano y control de versiones con Git.'
    },
    {
      title: 'Landing Page M. Rubio Topografía',
      institution: 'Empresa especializada en servicios topográficos · Florencia, Colombia',
      page: 'https://mrtopografia.github.io/MRTopografia/',
      description:
        'Diseño y desarrollo del sitio institucional para M. Rubio Topografía, empresa especializada en topografía, geodesia y vuelos con drones. Incluye galería filtrable de proyectos reales, diseño responsivo y formulario híbrido de contacto (EmailJS y WhatsApp).'
    },
    {
      title: 'Landing Page Carlitos Performance',
      institution: 'Taller especializado en servicios electromecánicos · Paternal, CABA',
      page: 'https://tallercarlitosperformance.github.io/carlitosperformance/',
      description:
        'Desarrollo del sitio web oficial para Carlitos Performance, un taller mecánico multimarca con más de dos décadas de trayectoria. Implementado con HTML5, CSS3 y JavaScript, integrando detalle de servicios, Google Maps y turnero prearmado a WhatsApp.'
    }
  ];

  /**
   * Avanza o retrocede en el carrusel de experiencia de forma circular.
   *
   * @param direction `-1` para el elemento anterior, `1` para el siguiente.
   */
  moveCarouselExperiencia(direction: number): void {
    const total = this.carouselItemsExperiencia.length;
    this.currentIndexExperiencia = (this.currentIndexExperiencia + direction + total) % total;
  }
}
