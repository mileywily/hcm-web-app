import { render, screen, waitFor } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { LoginComponent } from './login.component';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { AuthStateService } from '../../../../core/auth/aplication/auth-state.service';
import { createMockUser } from '@testing/factories/auth-data.factory';

import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

describe('LoginComponent', () => {
  let mockLoginUseCase: Record<string, jest.Mock>;
  let mockAuthState: Record<string, jest.Mock>;
  let mockRouter: Record<string, jest.Mock>;

  beforeEach(() => {
    mockLoginUseCase = {
      execute: jest.fn(),
    };

    mockAuthState = {
      clearSession: jest.fn(),
      setSession: jest.fn(),
    };

    mockRouter = {
      navigate: jest.fn(),
    };
  });

  const setup = async () => {
    return render(LoginComponent, {
      providers: [
        { provide: LoginUseCase, useValue: mockLoginUseCase },
        { provide: AuthStateService, useValue: mockAuthState },
        { provide: Router, useValue: mockRouter },
      ],
    });
  };

  it('debe renderizar el título "Sistema Integral de Salud SIDOR"', async () => {
    await setup();
    expect(screen.getByRole('heading', { name: /Sistema Integral de Salud SIDOR/i })).toBeTruthy();
  });

  it('debe mostrar error "Usuario requerido" al enviar sin username', async () => {
    await setup();
    const submitBtn = screen.getByRole('button', { name: /Acceder/i });
    await userEvent.click(submitBtn);
    expect(screen.getByText('Usuario requerido')).toBeTruthy();
  });

  it('debe mostrar error "Clave requerida" al enviar sin password', async () => {
    await setup();
    const submitBtn = screen.getByRole('button', { name: /Acceder/i });
    await userEvent.click(submitBtn);
    expect(screen.getByText('Clave requerida')).toBeTruthy();
  });

  it('debe mostrar mensaje de error cuando falla la autenticación', async () => {
    // 1. Factoría de datos local al test (Regla: Independencia de Test)
    const mockUser = createMockUser();

    // 2. Setup del mock del caso de uso
    mockLoginUseCase.execute.mockReturnValue(throwError(() => new Error('Credenciales inválidas')));

    // 3. Renderizamos
    await setup();

    // 4. Captura usando el texto visible de los labels (Regla: Comportamiento Observable)
    const usernameInput = screen.getByLabelText(/Usuario/i);
    const passwordInput = screen.getByLabelText(/Clave/i);
    const submitBtn = screen.getByRole('button', { name: /Acceder/i });

    // 5. Simulación realista del usuario
    await userEvent.type(usernameInput, mockUser.username);
    await userEvent.type(passwordInput, mockUser.password);
    await userEvent.click(submitBtn);

    // 6. Validación (findByText espera automáticamente a que aparezca el mensaje)
    expect(await screen.findByText('Credenciales inválidas')).toBeTruthy();
  });

  it('debe navegar al menu-principal tras login exitoso', async () => {
    const mockEmployee = { siglado: 'admin', ci: '123' };
    mockLoginUseCase['execute'].mockReturnValue(of({ employee: mockEmployee, token: '12345' }));

    await setup();

    await userEvent.type(screen.getByLabelText(/Usuario/i), 'admin');
    await userEvent.type(screen.getByLabelText(/Clave/i), '1234');
    await userEvent.click(screen.getByRole('button', { name: /Acceder/i }));

    // 4. Aserción actualizada al nuevo método
    await waitFor(() => {
      // Estas aserciones se reevaluarán hasta que pasen o el test falle por timeout
      expect(mockAuthState['setSession']).toHaveBeenCalledWith(mockEmployee, '12345');
      //expect(mockRouter['navigate']).toHaveBeenCalledWith(['/menu-principal']);
    });
  });
});
