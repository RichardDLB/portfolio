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
      title: 'Desarrollador Web Freelance · ArCo Estudio Web',
      institution: 'Emprendimiento de Diseño Web y Comunicación · Dic 2026 – Actualidad',
      page: 'https://arcoestudioweb.com',
      description:
        'Diseño y desarrollo de soluciones web a medida para PyMEs, comercios locales y profesionales independientes, con foco en claridad, rendimiento móvil (imágenes WebP, CSS modular), selectores dinámicos y flujos de contacto orientados a consultas comerciales.'
    },
    {
      title: 'Landing Page Carlitos Performance',
      institution: 'Taller especializado en servicios electromecánicos · Paternal, CABA · Ago – Sep 2025',
      page: 'https://tallercarlitosperformance.github.io/carlitosperformance/',
      description:
        'Desarrollo del sitio web oficial para Carlitos Performance, un taller mecánico multimarca con más de dos décadas de trayectoria. Implementado con HTML5, CSS3 y JavaScript, integrando detalle de servicios, Google Maps y turnero prearmado a WhatsApp.'
    },
    {
      title: 'Landing Page M. Rubio Topografía',
      institution: 'Empresa especializada en servicios topográficos · Florencia, Colombia · Jun – Jul 2025',
      page: 'https://mrtopografia.github.io/MRTopografia/',
      description:
        'Diseño y desarrollo del sitio institucional para M. Rubio Topografía, empresa especializada en topografía, geodesia y vuelos con drones. Incluye galería filtrable de proyectos reales, diseño responsivo y formulario híbrido de contacto (EmailJS y WhatsApp).'
    },
    {
      title: 'Landing Page El Ingeniero C&L',
      institution: 'Ferretería y materiales para la construcción · Armenia, Colombia · Ene – Feb 2025',
      page: 'https://elingenierocyl.github.io/ferreteria/',
      description:
        'Plataforma comercial desarrollada con HTML5, CSS3, Bootstrap y JavaScript. Organizada por líneas de producto con cotizador prearmado a WhatsApp, diseño responsivo, redacción adaptada al mercado colombiano y control de versiones con Git.'
    },
    {
      title: 'Landing Page Tintico',
      institution: 'Cafetería de especialidad Tintico · Palermo Soho, CABA · Dic 2023 – Abr 2025',
      page: 'https://tinticocafeteria.github.io/Tintico/',
      description:
        'Sitio web multi-idioma (español, inglés y portugués) desarrollado con HTML5, CSS3, Bootstrap y JavaScript. Cuenta con menú interactivo por categorías, diseño responsivo optimizado para dispositivos móviles, gestión de versiones con Git y despliegue en GitHub Pages.'
    },
    {
      title: 'Habilitación Inteligente · Innova Lab 2026',
      institution: 'Equipo N° 20 · GCBA / Talento Tech · Demo Day Auditorio Uspallata · 2026',
      page: 'https://habilitacioninteligente.vercel.app/',
      description:
        'Aplicación seleccionada entre 12 de 30 equipos para el Demo Day en el Auditorio Uspallata y publicada en innovalab.bue.edu.ar. Rol principal en Frontend (React 19, Vite, Tailwind CSS, MapLibre GL Ciudad 3D y Obelisco V2), con aportes en Backend y realización del video de presentación con IA generativa.'
    },
    {
      title: 'Workshop Leader · Talleres de Programación en JavaScript',
      institution: 'TUMO Buenos Aires · Feb – Dic 2026',
      page: '',
      description:
        'Dictado de talleres prácticos de 2 horas en JavaScript en dos niveles: fundamentos (variables globales/locales, condicionales, operadores, Math, funciones y setTimeout/setInterval) con proyecto final en turtle.js, y Programación Orientada a Objetos (arrays, objetos e instanciación) con desarrollo de videojuegos en p5.js.'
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
