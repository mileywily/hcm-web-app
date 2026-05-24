import { Observable } from 'rxjs';
import { Credentials } from '../models/credentials.model';

export interface IAuthRepository {
  authenticateLdap(
    credentials: Credentials,
  ): Observable<{ result: boolean; message: string; token?: string }>;
}
