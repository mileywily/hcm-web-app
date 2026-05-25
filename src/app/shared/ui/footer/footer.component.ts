import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `<footer class="footer-dummy"><h1>Sistema Integral de Salud SIDOR</h1></footer>`,
  styles: [
    `
      .footer-dummy {
        background-color: #333;
        color: white;
        padding: 1rem;
        text-align: center;
        margin-top: auto;
        font-size: 0.875rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
