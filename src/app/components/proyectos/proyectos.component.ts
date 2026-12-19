import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalWindowComponent } from '../terminal-window/terminal-window.component';

/**
 * Modelo de datos para cada proyecto destacado o académico.
 */
interface ProyectoItem {
  title: string;
  institution: string;
  page: string;
  description: string;
}

/**
 * Sección de proyectos propios y académicos (ArCo Estudio, Habilitación Inteligente,
 * POO Python y Portfolio Full Stack), presentada dentro de `<app-terminal-window>`.
 */
@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, TerminalWindowComponent],
  templateUrl: './proyectos.component.html',
  styleUrl: './proyectos.component.css'
})
export class ProyectosComponent {
  /** Índice activo del carrusel de proyectos. */
  currentIndexProyectos = 0;

  /** Listado de proyectos destacados y académicos. */
  carouselItemsProyectos: ProyectoItem[] = [
    {
      title: 'API REST de Productos (Node.js + Express)',
      institution: 'Proyecto Final Back-End · Talento Tech · Dic 2026',
      page: 'https://github.com/RichardDLB/BackEnd-Node.js-Express-TalentoTech',
      description:
        'API REST para administración de catálogo de productos en Firebase Firestore, estructurada en capas (routes, controllers, services, models y middlewares), con autenticación JWT (Bearer Token), cifrado con bcryptjs y despliegue productivo en Vercel (backend-nodejs-express-talentotech.vercel.app).'
    },
    {
      title: 'E-commerce Web SPA (React 19 + Vite)',
      institution: 'Proyecto Final React JS · Talento Tech · Jul 2026',
      page: 'https://richarddlb.github.io/Ecommerce-React-Js-Talento-Tech/',
      description:
        'Tienda online interactiva desarrollada con React 19, Vite, React Router y Firebase. Aplica componentes reutilizables, manejo de estado del carrito, navegación SPA y despliegue continuo en GitHub Pages.'
    },
    {
      title: 'ArCo Estudio Web',
      institution: 'Emprendimiento · Diseño Web y Comunicación',
      page: 'https://arcoestudioweb.com',
      description:
        'Sitio web oficial desarrollado a medida con HTML5, CSS3 y JavaScript. Incluye selector dinámico de moneda (ARS/USD), preselección de planes, formulario prearmado a WhatsApp, optimización de imágenes en formato WebP y despliegue en dominio propio con DNS y HTTPS.'
    },
    {
      title: 'Habilitación Inteligente',
      institution: 'Proyecto Web Frontend · GCBA / TecBA',
      page: 'https://habilitacioninteligente.vercel.app/',
      description:
        'Desarrollo frontend responsivo del módulo de consulta inteligente y barra de búsqueda interactiva. Construido con React 19, Vite, Tailwind CSS, MapLibre GL y el sistema de diseño oficial Obelisco V2 del Gobierno de la Ciudad de Buenos Aires.'
    },
    {
      title: 'Trabajo Práctico Final Integrador · Obras Urbanas GCBA',
      institution: 'Desarrollo de Sistemas Orientados a Objetos · IFTS N°18',
      page: 'https://github.com/RichardDLB/Trabajo-Practico-Final-Integrador-POO',
      description:
        'Sistema de gestión de obras urbanas del GCBA desarrollado en equipo con programación orientada a objetos en Python. Incluye importación de datasets desde archivos CSV, limpieza y normalización de datos con Pandas/NumPy, y persistencia con ORM Peewee en SQLite.'
    },
    {
      title: 'Portfolio Web Full Stack',
      institution: 'Proyecto Final · Argentina Programa 4.0',
      page: 'https://arprofront.web.app/',
      description:
        'Plataforma web donde los usuarios pueden registrarse, autenticarse con JWT y crear un perfil para personalizar su portfolio. Se utilizó Angular con TypeScript para el frontend, Java con Spring Boot para el backend y MySQL como base de datos, integrando Firebase para almacenamiento y Render para el despliegue.'
    }
  ];

  /**
   * Avanza o retrocede en el carrusel de proyectos de forma circular.
   *
   * @param direction `-1` para el elemento anterior, `1` para el siguiente.
   */
  moveCarouselProyectos(direction: number): void {
    const total = this.carouselItemsProyectos.length;
    this.currentIndexProyectos = (this.currentIndexProyectos + direction + total) % total;
  }
}
