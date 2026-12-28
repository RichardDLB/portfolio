import { Component } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { BannerComponent } from '../banner/banner.component';
import { EstudiosComponent } from '../estudios/estudios.component';
import { CertificacionesComponent } from '../certificaciones/certificaciones.component';
import { ExperienciaComponent } from '../experiencia/experiencia.component';
import { ProyectosComponent } from '../proyectos/proyectos.component';
import { ContactoComponent } from '../contacto/contacto.component';
import { FooterComponent } from '../footer/footer.component';
import { FloatingButtonComponent } from '../floating-button/floating-button.component';
import { WindowDockComponent } from '../window-dock/window-dock.component';

/**
 * Vista principal del portafolio que ensambla todas las secciones,
 * el dock inferior de ventanas cerradas y el botón de retorno superior.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavComponent,
    BannerComponent,
    EstudiosComponent,
    CertificacionesComponent,
    ExperienciaComponent,
    ProyectosComponent,
    ContactoComponent,
    FooterComponent,
    FloatingButtonComponent,
    WindowDockComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}
