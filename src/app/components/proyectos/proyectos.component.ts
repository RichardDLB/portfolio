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
        'Sitio web oficial desarrollado a medida con HTML5, CSS3, JavaScript y Schema.org JSON-LD. Incluye selector dinámico de moneda (ARS/USD), preselección de planes, cotizador prearmado a WhatsApp, imágenes WebP y dominio propio con DNS y HTTPS.'
    },
    {
      title: 'Habilitación Inteligente',
      institution: 'Innova Lab 2026 (Equipo N° 20) · GCBA / Talento Tech',
      page: 'https://habilitacioninteligente.vercel.app/',
      description:
        'Seleccionado entre 12 de 30 equipos para el Demo Day en el Auditorio Uspallata y publicado en innovalab.bue.edu.ar. Rol principal en Frontend (React 19, Vite, Tailwind CSS, MapLibre GL Ciudad 3D y Obelisco V2), más aportes en Backend y video de presentación con IA generativa.'
    },
    {
      title: 'TAR Aula (App de escritorio macOS)',
      institution: 'Automatización de aulas · TUMO Núñez · Electron + SSH',
      page: '',
      description:
        'Aplicación de escritorio desarrollada en equipo de 3 personas con Electron 43 y ssh2 para controlar aulas de Macs desde una sola pantalla: silenciar audio, limpiar escritorios, abrir aplicaciones y reiniciar equipos de forma remota y segura.'
    },
    {
      title: 'Trabajo Práctico Final Integrador · Obras Urbanas GCBA',
      institution: 'Desarrollo de Sistemas Orientados a Objetos · IFTS N°18',
      page: 'https://github.com/RichardDLB/Trabajo-Practico-Final-Integrador-POO',
      description:
        'Sistema de gestión de obras urbanas del GCBA desarrollado en equipo con programación orientada a objetos en Python. Incluye importación de datasets desde archivos CSV, limpieza y normalización de datos con Pandas/NumPy, y persistencia con ORM Peewee en SQLite.'
    },
    {
      title: 'Portfolio Web Full Stack (Refactor 2026)',
      institution: 'Argentina Programa 4.0 · #YoProgramo · Spring Boot + Angular',
      page: 'https://github.com/RichardDLB/arproback',
      description:
        'Aplicación Full-Stack CRUD con autenticación JWT stateless (ROLE_ADMIN), Angular 15 + TypeScript (AuthGuard, Interceptor HTTP, environments, estados de carga/error) y API REST en Java 17 + Spring Boot 2.7 (Swagger UI, @Valid, GlobalExceptionHandler, Docker y seed SQL 2026 en MySQL 8). Repos: arproback y arprofront. Demo frontend: https://arprofront.web.app/.'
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
