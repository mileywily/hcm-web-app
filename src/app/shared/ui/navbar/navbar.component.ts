import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `<nav class="navbar-dummy">Navbar Dummy</nav>`,
  styles: [
    `
      .navbar-dummy {
        background-color: var(--primary-color, #3b82f6);
        color: white;
        padding: 1rem;
        text-align: center;
        font-weight: bold;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {}
