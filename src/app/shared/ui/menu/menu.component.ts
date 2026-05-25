import { Component, ChangeDetectionStrategy, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  template: `
    <div class="menu-dummy">
      <h3>Menu Opciones</h3>
      <div class="menu-buttons">
        <button (click)="onSelect('citas')" [disabled]="!activarCitas">Citas</button>
        <button (click)="onSelect('triaje')" [disabled]="!activarTriaje">Triaje</button>
        <button (click)="onSelect('electivas')" [disabled]="!activarElectivas">Electivas</button>
      </div>
    </div>
  `,
  styles: [
    `
      .menu-dummy {
        background-color: #fff;
        padding: 1rem;
        border: 1px solid #ddd;
        border-radius: 8px;
      }
      .menu-buttons {
        display: flex;
        gap: 0.5rem;
        margin-top: 1rem;
      }
      button {
        padding: 0.5rem 1rem;
        cursor: pointer;
        border: 1px solid var(--primary-color, #3b82f6);
        background-color: var(--primary-color, #3b82f6);
        color: white;
        border-radius: 4px;
      }
      button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuComponent {
  @Input() activarCitas = false;
  @Input() activarTriaje = false;
  @Input() activarElectivas = false;

  @Output() enviar = new EventEmitter<string>();

  onSelect(tipo: string): void {
    this.enviar.emit(tipo);
  }
}
