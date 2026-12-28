import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css']
})
export class BannerComponent implements OnInit, OnDestroy {
  isAnimating: boolean = true; // Activa la animación
  currentText: string = ''; // Texto que se mostrará progresivamente
  fullTexts: string[] = ['Richard López', 'Desarrollador de Software', 'Full Stack Developer', 'Lic. en Comunicación']; // Textos completos
  currentIndex: number = 0; // Índice del texto actual
  typingSpeed: number = 100; // Velocidad de la animación (en milisegundos)
  eraseSpeed: number = 50; // Velocidad para borrar el texto (en milisegundos)
  private intervalId?: ReturnType<typeof setInterval>;
  private timeoutId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.typeText();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.timeoutId) clearTimeout(this.timeoutId);
  }

  typeText(): void {
    let index = 0;
    this.intervalId = setInterval(() => {
      if (index < this.fullTexts[this.currentIndex].length) {
        this.currentText += this.fullTexts[this.currentIndex].charAt(index);
        index++;
      } else {
        if (this.intervalId) clearInterval(this.intervalId);
        this.timeoutId = setTimeout(() => this.eraseText(), 2000); // Espera 2 segundos antes de borrar
      }
    }, this.typingSpeed);
  }

  eraseText(): void {
    this.intervalId = setInterval(() => {
      if (this.currentText.length > 0) {
        this.currentText = this.currentText.slice(0, -1); // Borra un carácter
      } else {
        if (this.intervalId) clearInterval(this.intervalId);
        this.currentIndex = (this.currentIndex + 1) % this.fullTexts.length; // Cambia al siguiente texto
        this.timeoutId = setTimeout(() => this.typeText(), 500); // Espera 0.5 segundos antes de escribir el siguiente texto
      }
    }, this.eraseSpeed);
  }
}
