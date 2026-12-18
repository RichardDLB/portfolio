import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalWindowState, WindowManagerService } from '../../services/window-manager.service';

/**
 * Componente contenedor reutilizable que simula una ventana de
 * Símbolo del sistema / Windows Terminal en CSS puro (0 imágenes externas).
 *
 * Controles fieles al comportamiento de escritorio:
 * - `—` Minimizar: oculta la ventana y la envía al dock inferior en miniatura.
 * - `□` Maximizar / Restaurar: expande hasta un ancho máximo cómodo (`1220px`) o vuelve al estándar (`1000px`).
 * - `×` Cerrar: cierra la ventana por completo (se vuelve a abrir desde el Navbar).
 */
@Component({
  selector: 'app-terminal-window',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terminal-window.component.html',
  styleUrl: './terminal-window.component.css'
})
export class TerminalWindowComponent implements OnInit {
  private readonly windowManager = inject(WindowManagerService);

  /** Identificador único de la sección (se aplica al `id` del contenedor raíz). */
  @Input({ required: true }) windowId!: string;

  /** Título principal mostrado en la pestaña superior de la ventana. */
  @Input({ required: true }) tabTitle!: string;

  /** Texto breve mostrado en la vista previa del dock cuando la ventana se minimiza. */
  @Input() commandHint = '';

  ngOnInit(): void {
    this.windowManager.registerWindow(
      this.windowId,
      this.tabTitle,
      this.commandHint || `C:\\> ${this.tabTitle}`
    );
  }

  /** Estado reactivo actual de esta ventana. */
  get state(): TerminalWindowState {
    return this.windowManager.getState(this.windowId);
  }

  /** Indica si la ventana está oculta del flujo principal (minimizada o cerrada). */
  get isHidden(): boolean {
    return this.state === 'minimized' || this.state === 'closed';
  }

  /** Minimiza la ventana enviándola al dock inferior en miniatura. */
  onMinimize(): void {
    this.windowManager.minimize(this.windowId);
  }

  /** Expande la ventana hasta el ancho máximo controlado o la restaura a su tamaño normal. */
  onToggleMaximize(): void {
    this.windowManager.toggleMaximize(this.windowId);
  }

  /** Cierra la ventana completamente (se reabre desde el Navbar). */
  onClose(): void {
    this.windowManager.close(this.windowId);
  }
}
