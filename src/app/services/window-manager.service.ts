import { Injectable, computed, signal } from '@angular/core';

/**
 * Estados posibles para cada ventana de sección tipo terminal (comportamiento fiel a SO).
 * - `maximized`: estado inicial amplio que marca los márgenes de la página (`max-width: 1360px`).
 * - `normal`: tamaño reducido/compacto al presionar el botón de restaurar (`max-width: 1180px`).
 * - `minimized`: oculta del flujo principal y enviada al dock inferior en miniatura.
 * - `closed`: cerrada completamente; solo se vuelve a abrir desde la barra de navegación.
 */
export type TerminalWindowState = 'normal' | 'minimized' | 'maximized' | 'closed';

/**
 * Metadatos y estado reactivo de una ventana registrada.
 */
export interface ManagedWindow {
  /** Identificador único de la sección (coincide con el atributo `id` del DOM). */
  id: string;
  /** Título visible en la pestaña de la ventana y en la miniatura del dock. */
  title: string;
  /** Comando corto decorativo mostrado en la vista previa en miniatura. */
  commandHint: string;
  /** Estado actual de visualización. */
  state: TerminalWindowState;
  /** Último tamaño visible (`'maximized'` o `'normal'`) para restaurarlo con exactitud. */
  lastVisibleState: 'maximized' | 'normal';
}

/**
 * Servicio centralizado basado en Angular Signals para coordinar el estado
 * de las ventanas tipo terminal (inician en 1360px, se reducen a 1180px,
 * se minimizan al dock inferior o se cierran por completo).
 */
@Injectable({
  providedIn: 'root'
})
export class WindowManagerService {
  /** Mapa reactivo de ventanas registradas indexado por `id`. */
  private readonly windowsMap = signal<Record<string, ManagedWindow>>({});

  /**
   * Lista reactiva de ventanas actualmente minimizadas (`state === 'minimized'`),
   * utilizada por el dock inferior para mostrar las vistas previas en miniatura.
   */
  readonly minimizedWindows = computed<ManagedWindow[]>(() =>
    Object.values(this.windowsMap()).filter((win) => win.state === 'minimized')
  );

  /**
   * Registra una ventana en el gestor iniciando en tamaño amplio (`'maximized'`).
   *
   * @param id Identificador único de la sección en el DOM.
   * @param title Título mostrado en la pestaña y en la miniatura.
   * @param commandHint Texto breve de consola para la miniatura.
   */
  registerWindow(id: string, title: string, commandHint = ''): void {
    this.windowsMap.update((current) => {
      if (current[id]) {
        return current;
      }
      return {
        ...current,
        [id]: {
          id,
          title,
          commandHint: commandHint || `> ${title.toLowerCase()}`,
          state: 'maximized',
          lastVisibleState: 'maximized'
        }
      };
    });
  }

  /**
   * Obtiene el estado actual de una ventana registrada.
   *
   * @param id Identificador único de la ventana.
   * @returns Estado actual (`'maximized'` por defecto si aún no se registró).
   */
  getState(id: string): TerminalWindowState {
    return this.windowsMap()[id]?.state ?? 'maximized';
  }

  /**
   * Minimiza la ventana enviándola al dock inferior en miniatura.
   *
   * @param id Identificador único de la ventana.
   */
  minimize(id: string): void {
    this.setState(id, 'minimized');
  }

  /**
   * Alterna entre tamaño amplio inicial (`1360px`) y tamaño reducido (`1180px`).
   *
   * @param id Identificador único de la ventana.
   */
  toggleMaximize(id: string): void {
    this.windowsMap.update((current) => {
      const target = current[id];
      if (!target) return current;
      const nextState: 'maximized' | 'normal' =
        target.state === 'maximized' ? 'normal' : 'maximized';
      return {
        ...current,
        [id]: { ...target, state: nextState, lastVisibleState: nextState }
      };
    });
  }

  /**
   * Cierra la ventana por completo (no aparece en el dock inferior;
   * el usuario puede reabrirla haciendo clic en la sección desde el Navbar).
   *
   * @param id Identificador único de la ventana.
   */
  close(id: string): void {
    this.setState(id, 'closed');
  }

  /**
   * Restaura una ventana minimizada o cerrada a su último tamaño visible (`1360px` o `1180px`).
   *
   * @param id Identificador único de la ventana.
   */
  restore(id: string): void {
    const current = this.windowsMap()[id];
    if (!current) return;
    if (current.state === 'closed' || current.state === 'minimized') {
      this.setState(id, current.lastVisibleState);
    }
  }

  /**
   * Actualiza de forma inmutable el estado de una ventana existente.
   */
  private setState(id: string, state: TerminalWindowState): void {
    this.windowsMap.update((current) => {
      const target = current[id];
      if (!target || target.state === state) return current;
      return { ...current, [id]: { ...target, state } };
    });
  }
}
