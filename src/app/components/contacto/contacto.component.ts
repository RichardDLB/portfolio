import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { TerminalWindowComponent } from '../terminal-window/terminal-window.component';

/**
 * Sección de contacto directo mediante EmailJS envuelta en `<app-terminal-window>`.
 * Incluye validación nativa de correo, estado de envío y mensajes de retorno
 * integrados en la consola sin interrumpir con `alert()` nativo.
 */
@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule, TerminalWindowComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent {
  /** Modelo reactivo de los campos del formulario. */
  formData = {
    name: '',
    email: '',
    message: ''
  };

  /** Evita envíos duplicados mientras EmailJS procesa la solicitud. */
  isSending = false;

  /** Tipo y texto del mensaje de estado mostrado debajo del formulario. */
  feedbackType: 'success' | 'error' | null = null;
  feedbackMessage = '';

  /** Clave pública de EmailJS configurada para el portafolio. */
  private readonly emailJsPublicKey = 'P0G6z1NU3pYz5QSV9';

  constructor() {
    emailjs.init({ publicKey: this.emailJsPublicKey });
  }

  /**
   * Envía el mensaje a través de EmailJS cuando el formulario es válido.
   *
   * @param form Referencia al formulario Angular para validar y resetear.
   */
  async sendEmail(form: NgForm): Promise<void> {
    if (form.invalid || this.isSending) {
      return;
    }

    this.isSending = true;
    this.feedbackType = null;
    this.feedbackMessage = '';

    try {
      const serviceID = 'service_mvkc7ip';
      const templateID = 'template_4yx9lgh';

      await emailjs.send(serviceID, templateID, {
        from_name: this.formData.name,
        from_email: this.formData.email,
        message: this.formData.message
      });

      this.feedbackType = 'success';
      this.feedbackMessage = '¡Mensaje enviado con éxito! Te respondo a la brevedad.';
      form.resetForm();
      this.formData = { name: '', email: '', message: '' };
    } catch (error) {
      console.error('Error al enviar el correo:', error);
      this.feedbackType = 'error';
      this.feedbackMessage = 'No se pudo enviar el mensaje. Intentá nuevamente o escribime por WhatsApp.';
    } finally {
      this.isSending = false;
    }
  }

  /** Limpia el mensaje de estado al pulsar Borrar. */
  clearFeedback(): void {
    this.feedbackType = null;
    this.feedbackMessage = '';
  }
}
