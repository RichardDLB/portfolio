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
    },
    {
      title: 'Back-End / Node.js (80 hs)',
      institution: 'Talento Tech · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Diciembre 2026',
      description:
        'Desarrollo de servicios backend y APIs REST con Node.js y Express aplicando arquitectura en capas, autenticación con JWT, cifrado de credenciales, persistencia en Firebase Firestore y despliegue productivo en Vercel.'
    },
    {
      title: 'Innova Lab 2026 · 2.ª Edición',
      institution: 'Agencia de Habilidades para el Futuro · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Diciembre 2026 (13 semanas)',
      description:
        'Laboratorio interdisciplinario bajo metodologías ágiles (Scrum). Integré el Equipo N° 20 desarrollando Habilitación Inteligente — seleccionado entre 12 de 30 equipos para el Demo Day en el Auditorio Uspallata (GCBA) y publicado en innovalab.bue.edu.ar.'
    },
    {
      title: 'Google AI: Gemini, GenAI y Agentes con ADK',
      institution: 'Google (4 certificaciones)',
      duration: 'Finalizado · Diciembre 2026',
      description:
        'Ruta de formación en IA generativa y agentes: Introduction to Generative AI, Create Your First Gemini Application, Enterprise Agents and Use Cases y Build Your First Agent with Agent Development Kit (ADK).'
    },
    {
      title: 'React JS (80 hs)',
      institution: 'Talento Tech · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Julio 2026',
      description:
        'Desarrollo de aplicaciones web SPA con React, Vite, componentes reutilizables, manejo de estado, enrutamiento con React Router, integración con Firebase y despliegue en GitHub Pages.'
    },
    {
      title: 'Figma · Diseño de Interfaces',
      institution: 'Talento Tech · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Febrero 2026',
      description:
        'Formación sincrónica en prototipado, diseño de interfaces de usuario (UI), componentes reutilizables y flujo de trabajo entre diseño y desarrollo frontend con Figma.'
    },
    {
      title: 'Introducción a la Inteligencia Artificial',
      institution: 'Talento Tech · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Diciembre 2025',
      description:
        'Fundamentos de Inteligencia Artificial, modelos generativos y criterios prácticos para integrar herramientas de IA en flujos de trabajo de desarrollo y productividad.'
    },
    {
      title: 'GitHub: Armá tu perfil profesional',
      institution: 'Talento Tech · Ministerio de Educación (CABA)',
      duration: 'Finalizado · Noviembre 2025',
      description:
        'Taller práctico orientado a documentación técnica de repositorios, buenas prácticas en GitHub y presentación profesional de proyectos de software.'
    },
    {
      title: 'Power BI (8 hs)',
      institution: 'Santander Open Academy · ID: OA-2025-0917001728747',
      duration: 'Finalizado · Septiembre 2025',
      description:
        'Introducción al análisis y visualización de datos con Power BI (2 módulos y autoevaluación) para la construcción de tableros interactivos y reportes orientados a la toma de decisiones.'
    },
    {
      title: 'JavaScript Essentials 1 (JSE)',
      institution: 'Cisco Networking Academy®',
      duration: 'Finalizado · Marzo 2024',
      description:
        'Formación en fundamentos de JavaScript, estructuras de datos, funciones y lógica de programación orientada al desarrollo web moderno.'
    },
    {
      title: 'Full Stack Java',
      institution: 'Codo a Codo 4.0 (GCBA)',
      duration: 'Finalizado · Enero 2024',
      description:
        'Desarrollo web Full Stack con Java, bases de datos relacionales y buenas prácticas para el diseño e implementación de aplicaciones web.'
    },
    {
      title: 'IT Bootcamp Diseño Web (64 hs)',
      institution: 'Alkemy',
      duration: 'Finalizado · Noviembre 2023',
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
