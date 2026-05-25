import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutFacadeService } from '../../application/layout-facade.service';
import { NavbarComponent } from '../../../../shared/ui/navbar/navbar.component';
import { FooterComponent } from '../../../../shared/ui/footer/footer.component';
import { MenuComponent } from '../../../../shared/ui/menu/menu.component';

@Component({
  selector: 'app-menu-principal',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, MenuComponent],
  templateUrl: './menu-principal.component.html',
  styleUrls: ['./menu-principal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuPrincipalComponent {
  public readonly layoutFacade = inject(LayoutFacadeService);

  // Exponemos los permisos pre-computados (Signal) a la vista
  public readonly permissions = this.layoutFacade.permissions;

  onMenuEnviar(evento: string): void {
    this.layoutFacade.setMenuSelection(evento);
  }
}
