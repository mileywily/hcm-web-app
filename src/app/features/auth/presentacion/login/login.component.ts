import { Component, ChangeDetectionStrategy, inject, signal, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';

import { AuthStateService } from '../../../../core/auth/aplication/auth-state.service';
import { LoginUseCase } from '../../application/use-cases/login.use-case';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    MessageModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly loginUseCase = inject(LoginUseCase);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly isSubmitted = signal(false);

  readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor() {
    this.authState.clearSession();
  }

  onSubmit(): void {
    this.isSubmitted.set(true);
    this.errorMessage.set('');

    if (this.form.invalid) {
      return;
    }
    //console.log('✅ Formulario VÁLIDO. Ejecutando UseCase...');
    this.isLoading.set(true);

    this.loginUseCase
      .execute(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => {
          this.isLoading.set(false);

          // 2. CAMBIO: Reemplazamos login() por setSession()
          // Delegamos la persistencia al servicio de estado puro
          this.authState.setSession(result.employee, result.token);

          // console.log('¿Está autenticado?', this.authState.isAuthenticated());
          // console.log('Token en storage:', this.authState.getToken());

          this.router.navigate(['/menu-principal']);
        },
        error: (err: Error) => {
          this.isLoading.set(false);
          this.errorMessage.set(err.message);
        },
      });
  }
}
