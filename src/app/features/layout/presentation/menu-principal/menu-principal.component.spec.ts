import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { MenuPrincipalComponent } from './menu-principal.component';
import { LayoutFacadeService } from '../../application/layout-facade.service';
import { signal } from '@angular/core';
// Utiliza el path alias de tu tsconfig
import { createMockPermissions } from '@testing/factories/permissions-data.factory';

describe('MenuPrincipalComponent', () => {
  let mockLayoutFacade: jest.Mocked<Partial<LayoutFacadeService>>;
  beforeEach(() => {
    // Inyectamos el mock centralizado en el beforeEach para cumplir con DRY
    mockLayoutFacade = {
      // Usamos la factoría y sobrescribimos solo lo necesario para el test base
      //permissions: signal(createMockPermissions({ hasCitasAdmin: true })),
      permissions: signal(createMockPermissions({ hasCitasAdmin: true })),
      setMenuSelection: jest.fn(),
    };
  });

  const setup = async () => {
    return render(MenuPrincipalComponent, {
      providers: [{ provide: LayoutFacadeService, useValue: mockLayoutFacade }],
    });
  };

  it('debe habilitar el menú de Citas y deshabilitar Triaje basándose en los permisos del usuario', async () => {
    await setup();

    // Validación puramente visual basada en roles de accesibilidad (ARIA)
    const btnCitas = screen.getByRole('button', { name: /Citas/i });
    expect(btnCitas).not.toBeDisabled();

    const btnTriaje = screen.getByRole('button', { name: /Triaje/i });
    expect(btnTriaje).toBeDisabled();
  });

  it('debe delegar la selección al facade cuando el usuario interactúa con una opción habilitada', async () => {
    await setup();
    const user = userEvent.setup();

    // 1. Arrange: Buscamos el elemento interactuable
    const btnCitas = screen.getByRole('button', { name: /Citas/i });

    // 2. Act: Simulamos la interacción real del usuario
    await user.click(btnCitas);

    // 3. Assert: Verificamos el Side-Effect en el servicio inyectado
    // Nota: Asume que el componente <app-menu> internamente emite el objeto esperado al hacer clic
    expect(mockLayoutFacade.setMenuSelection).toHaveBeenCalled();
  });

  it('debe reaccionar dinámicamente si los permisos cambian (reactividad con Signals)', async () => {
    const { fixture } = await setup();

    // Verificamos estado inicial
    expect(screen.getByRole('button', { name: /Electivas/i })).toBeDisabled();

    // Simulamos un cambio de estado en la Signal
    mockLayoutFacade.permissions.set(createMockPermissions({ hasElectivasAdmin: true }));
    fixture.detectChanges(); // Necesario en Angular Testing Library para propagar cambios en Signals

    // Validamos que el UI se actualice
    expect(screen.getByRole('button', { name: /Electivas/i })).not.toBeDisabled();
  });
});
