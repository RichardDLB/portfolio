# Portfolio Personal — Richard López

Portafolio web profesional desarrollado en **Angular 19** con una estética inspirada en consola / **Símbolo del sistema (Windows Terminal)**, priorizando simplicidad visual, identidad propia y rendimiento liviano sin librerías UI pesadas.

* **URL de producción:** https://richarddlb.github.io/portfolio/
* **Repositorio:** https://github.com/RichardDLB/portfolio
* **Autor:** Richard López — Estudiante del último año de la Tecnicatura Superior en Desarrollo de Software (IFTS N°18) & Licenciado en Comunicación Social y Periodismo.

---

## Características principales

* **Fondo espacial global en CSS puro:** fondo oscuro estrellado con brillo suave animado únicamente con `opacity` en GPU (0 KB de imágenes, sin consumo continuo de layout) sobre el cual flotan el Banner y las ventanas de consola.
* **Sistema de ventanas interactivas estilo Terminal (`<app-terminal-window>`):**
  * Componente Angular 19 reutilizable aplicado a **Estudios**, **Experiencia**, **Proyectos** y **Contacto** mediante proyección de contenido (`<ng-content>`) y **100% CSS puro**.
  * Controles funcionales reales fieles al escritorio: inician en ancho estructural amplio (**`1360px`**), el botón **`□`** las reduce a **`1180px`** (o las vuelve a ampliar), **`—` (Minimizar)** las envía al dock inferior en miniatura y **`×` (Cerrar)** las oculta por completo para reabrirlas desde el menú superior.
  * Efecto máquina de escribir optimizado en cada título (`.terminal-title` en `styles.css`), ejecutado una sola vez con `forwards` y cursor verde parpadeando suavemente (respetando `prefers-reduced-motion`).
  * Gestión reactiva centralizada mediante **Angular Signals** (`WindowManagerService`).
  * **Dock inferior en miniatura (`<app-window-dock>`):** aparece únicamente cuando el usuario minimiza una o varias ventanas, permitiendo restaurarlas en 1 clic conservando su estado interno.
* **Descarga de CV bilingüe:** modal integrado para descargar el currículum actualizado en **Español** o **Inglés** (PDF).
* **Formulario de contacto directo:** integración con **EmailJS** y validación nativa de Angular.
* **Navegación fluida sin conflictos de router:** desplazamiento suave por secciones y botón flotante de retorno superior sin recarga de página.

---

## Stack tecnológico

* **Framework:** Angular 19 (Standalone Components + Signals)
* **Lenguaje:** TypeScript 5.7
* **Estilos:** CSS3 nativo (sin frameworks pesados)
* **Correo:** `@emailjs/browser`
* **Despliegue:** GitHub Pages (`angular-cli-ghpages`)

---

## Estructura del proyecto

```text
src/
├── app/
│   ├── services/
│   │   └── window-manager.service.ts      # Estado reactivo de ventanas (Angular Signals)
│   └── components/
│       ├── terminal-window/               # Contenedor reutilizable estilo Símbolo del sistema
│       ├── window-dock/                   # Barra inferior de ventanas cerradas en miniatura
│       ├── nav/                           # Barra de navegación, redes, WhatsApp y modal CV
│       ├── banner/                        # Presentación principal con animación de escritura
│       ├── estudios/                      # Formación académica y certificaciones
│       ├── experiencia/                   # TUMO Buenos Aires y sitios web para clientes
│       ├── proyectos/                     # ArCo Estudio, Habilitación Inteligente, POO y Full Stack
│       ├── contacto/                      # Formulario conectado a EmailJS
│       ├── footer/                        # Pie de página
│       └── floating-button/               # Botón flotante de retorno suave al inicio
├── assets/
│   ├── docs/                              # CVs en PDF (ES / EN)
│   └── img/                               # Favicon y recursos gráficos
└── styles.css                             # Estilos globales base
```

---

## Comandos de desarrollo y despliegue

### Instalar dependencias
```bash
npm install
```

### Servidor de desarrollo local
```bash
npm start
```

### Compilar para producción (`dist/portfolio`)
```bash
npm run build
```

### Desplegar en GitHub Pages
```bash
npx angular-cli-ghpages --dir=dist/portfolio
```

---

## Registro de cambios

Todos los cambios, correcciones de auditoría y mejoras evolutivas están documentados en [CHANGELOG.md](./CHANGELOG.md).
