# Changelog — Portfolio Richard López

Registro cronológico de mejoras, correcciones técnicas y decisiones de arquitectura del proyecto.  
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

---

## [2026-12-28] — Posicionamiento, nueva sección Certificaciones y orden de Experiencia

### Agregado
* **`CertificacionesComponent` (`#sectionCertificaciones`):** nueva ventana independiente estilo terminal con las 13 certificaciones, constancias y programas de formación continua (incluida la ruta **Google AI** de diciembre 2026), enlazada desde `NavComponent` y registrada en `WindowManagerService`.

### Actualizado
* **`BannerComponent`:** posicionamiento actualizado a **`Desarrollador de Software`** (texto animado y presentación) destacando calidad técnica, diseño, UX y comunicación clara.
* **`EstudiosComponent`:** ahora muestra exclusivamente la formación académica formal (**Tecnicatura Superior en Desarrollo de Software · IFTS N°18** y **Licenciatura en Comunicación Social y Periodismo · Univ. del Quindío**).
* **`ExperienciaComponent`:** incorporada **`Habilitación Inteligente · Innova Lab 2026`** inmediatamente después de las landing pages y ubicado **`Workshop Leader · TUMO Buenos Aires`** al cierre de la sección.
* **`ProyectosComponent`:** renombrada la tarjeta a **`Portfolio Web Full Stack`** y enlazada directamente a la interfaz desplegada **`https://arprofront.web.app/`**.

---

## [2026-12-27] — Refactor Full-Stack Argentina Programa y certificaciones Google AI

### Actualizado
* **`ProyectosComponent`:** actualizada la tarjeta de **`Portfolio Web Full Stack (Refactor 2026)`** (`arproback` / `arprofront`, Java 17, Spring Boot 2.7, Swagger UI, JWT `ROLE_ADMIN`, `AuthGuard`, `GlobalExceptionHandler`, Docker y seed 2026).
* **`EstudiosComponent`:** sumada la tarjeta **`Google AI: Gemini, GenAI y Agentes con ADK`** (4 certificaciones de Google, Diciembre 2026).
* **CV descargables (`src/assets/docs/`):** actualizados `richardCVEsp.pdf` y `richardCVEng.pdf` con las certificaciones de Google AI y `#YoProgramo`.

---

## [2026-12-25] — Actualización de proyectos y certificaciones

### Actualizado
* **`ProyectosComponent`:**
  * Sumado el proyecto **`TAR Aula (App de escritorio macOS)`** (Electron 43 + SSH2, automatización de aulas en TUMO Núñez, equipo de 3 personas).
  * Enriquecida la tarjeta de **`Habilitación Inteligente`** con el hito oficial de **Innova Lab 2026** (Equipo N° 20, seleccionado entre 12 de 30 equipos para el Demo Day en el Auditorio Uspallata, `innovalab.bue.edu.ar`, Ciudad 3D, aportes en Backend y video con IA generativa).
  * Actualizada la descripción de **`ArCo Estudio Web`** incluyendo `Schema.org JSON-LD`.
* **`EstudiosComponent`:**
  * Actualizado **`Innova Lab 2026 · 2.ª Edición`** con detalles de duración (13 semanas, Scrum) y hito del Demo Day.
  * Agregado ID de credencial (`OA-2025-0917001728747`) y carga horaria (`8 hs`) en **Power BI (Santander Open Academy)**.
  * Precisadas las fechas oficiales de **Introducción a la IA** (`Diciembre 2025`), **JavaScript Essentials 1** (`Marzo 2024`), **Full Stack Java** (`Enero 2024`) e **IT Bootcamp Diseño Web** (`64 hs · Noviembre 2023`).
* **CV descargables (`src/assets/docs/`):**
  * Reemplazados `richardCVEsp.pdf` (`120,125 bytes`) y `richardCVEng.pdf` (`118,762 bytes`) con las versiones actualizadas del 25/12/2026 (1 página A4 cada una).

---

## [Unreleased] — Rama `fix/rediseno-portfolio`

### Agregado
* **Navbar móvil responsive con menú hamburguesa (`NavComponent`):**
  * Reemplazado el apilamiento vertical permanente en móvil/tablet (`<= 1024px`) por una barra fija compacta (`~64px`) con logo en una línea y botón hamburguesa accesible (`44×44px`, `aria-expanded`, cierre automático al navegar o con tecla `Escape`).
  * Ajustado el margen superior del Banner en móvil para mantener libre el contenido debajo de la barra fija.
* **Fondo espacial global con estrellas en CSS puro (`src/styles.css` + `BannerComponent`):**
  * Unificado todo el sitio sobre un fondo espacial oscuro (`#05070d`) con dos capas fijas de estrellas en `radial-gradient` y centelleo suave optimizado únicamente sobre `opacity` en GPU (con soporte `prefers-reduced-motion`).
  * Eliminada por completo la dependencia de la imagen `fondoDos.jpg` en el Banner y en las 4 secciones (0 imágenes de fondo descargadas). El Banner ahora flota limpio sobre el fondo espacial alineado a `1360px`.
  * Ajustados Navbar y Footer con tonos oscuros translúcidos para integrarse sin cortes blancos.
* **Sistema liviano de ventanas interactivas estilo Símbolo del sistema (aplicado a `Estudios`, `Experiencia`, `Proyectos` y `Contacto`):**
  * `WindowManagerService` (`src/app/services/window-manager.service.ts`): gestión reactiva de estado (`maximized`, `normal`, `minimized`, `closed`) utilizando **Angular Signals** y recordando el último tamaño visible al restaurar.
  * `TerminalWindowComponent` (`src/app/components/terminal-window/`): contenedor reutilizable en CSS puro (`rgba(12, 12, 12, 0.94)` + barra Windows 11 Terminal + SVG inline) con controles fieles a escritorio:
    * **Tamaño inicial (`maximized`):** **`1360px`** centrados (marcando la estructura general de la página).
    * **`□` Reducir / Maximizar:** alterna entre **`1360px`** y **`1180px`** centrados.
    * **`—` Minimizar:** oculta la ventana y la envía al dock inferior en miniatura.
    * **`×` Cerrar:** cierra la ventana por completo (no aparece en el dock; se vuelve a abrir desde la barra de navegación superior).
  * `WindowDockComponent` (`src/app/components/window-dock/`): barra flotante inferior que solo se muestra cuando existen ventanas minimizadas, permitiendo restaurarlas en 1 clic preservando su estado interno.
  * **Efecto máquina de escribir optimizado (`.terminal-title` en `src/styles.css`):** reutilizado en los 4 títulos (`Estudios`, `Experiencia`, `Proyectos`, `Contacto`); se escribe una sola vez (`forwards`) dejando el título siempre legible con cursor verde parpadeando y soporte para `prefers-reduced-motion`, eliminando el recálculo continuo de layout en bucle infinito.
  * **Integración uniforme en 4 secciones:** contadores de diapositivas (`1 / N`) en los carruseles de Estudios, Experiencia y Proyectos, eliminación de la imagen de fondo `fondoDos.jpg` en esas 4 tarjetas (reemplazada por `#0c0c0c` en CSS puro), y mensajes de estado integrados en el formulario de Contacto (reemplazando `alert()` nativo).
  * Sincronización con `NavComponent`: hacer clic en una sección del menú restaura automáticamente la ventana si estaba cerrada o minimizada antes de hacer scroll.
* **Contenido y experiencia actualizados (alineados con el CV):**
  * Sumada experiencia como **Workshop Leader · Taller de Programación en TUMO Buenos Aires** (Febrero - Diciembre, JavaScript, Turtle.js y p5.js) en `Experiencia`.
  * Sumados **ArCo Estudio Web** (`https://arcoestudioweb.com`) y **Habilitación Inteligente** (`https://habilitacioninteligente.vercel.app/`) en `Proyectos`.
  * Sumadas certificaciones técnicas en `Estudios`: *JavaScript Essentials 1 (Cisco 2024)*, *Full Stack Java (Codo a Codo 4.0 · 2023)* e *IT Bootcamp Diseño Web (Alkemy · 2023)*.
* **Documentación del repositorio:** creados `README.md` y `CHANGELOG.md`, además de comentarios TSDoc y encabezados explicativos en todos los componentes y servicios nuevos/modificados.

### Corregido (Auditoría técnica y responsive 1280×800 y 390×844)
* **Consola Angular (`NG04002`):** reemplazada la navegación por `#hash` crudo en `NavComponent` por scroll suave programático (`scrollToSection`), eliminando los 4 errores de ruta inexistente en consola.
* **Botón flotante `↑`:** reemplazado `<a href="">` (que recargaba toda la app Angular) por `<button type="button">` con `window.scrollTo({ top: 0, behavior: 'smooth' })` y `pointer-events: none` en el contenedor para no interferir con clics detrás.
* **Navbar fijo cubriendo títulos en escritorio:** agregado `top: 0` en `.containerNav` y `scroll-margin-top: 96px` en las secciones.
* **Banner aplastado en celular (`390px`):** reordenados los bloques `@media (max-width: 1200px)` al final de `banner.component.css` para que `.container1` y `.container2` ocupen `100%` del ancho (`359px` en lugar de `179.5px`).
* **Superposición de URLs largas en carruseles móviles:** agregado `overflow: hidden` en cada `.carousel-item-*` y `overflow-wrap: anywhere` / `word-break: break-word` en los enlaces de `Experiencia` y `Proyectos`.
* **Formulario de Contacto:** asociados los `<label>` con `id="name"` e `id="email"`, agregada la directiva `email` de Angular para validar formato real de correo y mejorado el contraste del botón `ENVIAR` en estado `disabled`.
* **Ortografía, datos y enlaces:** corregidos `lang="es"`, *«Licenciado»*, *«énfasis»*, *«electromecánicos»*, *«Inglés»*, *«Bootstrap»*, *«Spring Boot»*, URL de El Ingeniero, enlace de WhatsApp móvil argentino (`https://wa.me/5491136199072`, sin `<button routerLink="/">` inválido adentro) y textos profesionales sin menciones a plantillas.
* **Higiene Angular:** agregada limpieza de temporizadores (`ngOnDestroy`) en `BannerComponent`, depuradas rutas sueltas en `app.routes.ts` y eliminada la dependencia circular `"portfolio": "file:"` de `package.json`.

---

## [1.0.0] — Versión inicial (`main`)
* Implementación base del portafolio personal en Angular 19 con secciones de Banner, Estudios, Experiencia, Proyectos, Contacto (EmailJS), modal de descarga de CV (ES/EN) y despliegue inicial en GitHub Pages.
