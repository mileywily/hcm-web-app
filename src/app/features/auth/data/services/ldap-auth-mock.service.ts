import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { IAuthRepository } from '../../domain/ports/auth.port';
import { Credentials } from '../../domain/models/credentials.model';

@Injectable({ providedIn: 'root' })
export class LdapAuthMockService implements IAuthRepository {
  authenticateLdap(
    credentials: Credentials,
  ): Observable<{ result: boolean; message: string; token?: string }> {
    if (credentials.username === 'admin' && credentials.password === '1234') {
      return of({ result: true, message: 'OK', token: 'mock-jwt-token-12345' }).pipe(delay(500));
    }
    return of({ result: false, message: 'Credenciales inválidas' }).pipe(delay(500));
  }
}
