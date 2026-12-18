import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagedWindow, WindowManagerService } from '../../services/window-manager.service';

/**
 * Barra inferior compacta que muestra en miniatura las ventanas minimizadas con `—`.
 * Solo se renderiza cuando existe al menos una ventana minimizada; las ventanas
 * cerradas con `×` se reabren directamente desde la barra de navegación superior.
 */
@Component({
  selector: 'app-window-dock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './window-dock.component.html',
  styleUrl: './window-dock.component.css'
})
export class WindowDockComponent {
  private readonly windowManager = inject(WindowManagerService);

  /** Señal reactiva de ventanas minimizadas listas para restaurar. */
  readonly minimizedWindows = this.windowManager.minimizedWindows;

  /**
   * Restaura una ventana minimizada a su estado visible y desplaza la vista
   * suavemente hasta su posición en la página.
   */
  restoreWindow(win: ManagedWindow): void {
    this.windowManager.restore(win.id);
    setTimeout(() => {
      const target = document.getElementById(win.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  }
}
