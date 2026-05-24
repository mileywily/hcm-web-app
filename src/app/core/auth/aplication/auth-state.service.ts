import { Injectable, signal, computed, inject } from '@angular/core';
import { StorageService } from '../data/storage.service';
import { Employee } from '../../../features/auth/domain/models/employee.model';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly storageService = inject(StorageService);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly EMPLOYEE_KEY = 'auth_employee';

  readonly currentUser = signal<Employee | null>(this.loadInitialState());

  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  private loadInitialState(): Employee | null {
    const data = this.storageService.getItem(this.EMPLOYEE_KEY);
    return data ? JSON.parse(data) : null;
  }

  setSession(employee: Employee, token?: string): void {
    this.currentUser.set(employee);
    this.storageService.setItem(this.EMPLOYEE_KEY, JSON.stringify(employee));
    //this.storageService.setItem(this.TOKEN_KEY, token);
    if (token) {
      this.storageService.setItem(this.TOKEN_KEY, token);
    }
  }

  clearSession(): void {
    this.currentUser.set(null);
    this.storageService.removeItem(this.EMPLOYEE_KEY);
    this.storageService.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return this.storageService.getItem(this.TOKEN_KEY);
  }
}
