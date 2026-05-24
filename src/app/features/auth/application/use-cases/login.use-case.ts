import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, throwError, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { LdapAuthMockService } from '../../data/services/ldap-auth-mock.service';
import { EmployeeApiMockService } from '../../data/services/employee-api-mock.service';
import { UserRolesService } from '../../data/services/user-roles.service';
import { Credentials } from '../../domain/models/credentials.model';
import { Employee } from '../../domain/models/employee.model';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  private readonly authRepo = inject(LdapAuthMockService);
  private readonly employeeRepo = inject(EmployeeApiMockService);
  private readonly userRolesService = inject(UserRolesService);

  execute(credentials: Credentials): Observable<{ employee: Employee; token?: string }> {
    return this.authRepo.authenticateLdap(credentials).pipe(
      switchMap((authResponse) => {
        if (!authResponse.result) {
          return throwError(() => new Error(authResponse.message));
        }

        // Obtener ID del usuario
        return this.employeeRepo.getUserIdBySir(credentials.username).pipe(
          switchMap((userResult) => {
            if (!userResult || !userResult.idUsuario) {
              return throwError(() => new Error('No tiene acceso al sistema'));
            }

            // Paralelizar la obtención de roles y perfiles
            const roles$ = this.employeeRepo.getRolesByUserId(userResult.idUsuario);
            const profiles$ = this.employeeRepo.getProfilesByUserId(userResult.idUsuario);

            return forkJoin({ roles: roles$, profiles: profiles$ }).pipe(
              switchMap(({ roles, profiles }) => {
                this.userRolesService.saveRoles(roles);
                this.userRolesService.saveProfiles(profiles);

                // Obtener Info Básica del Empleado
                return this.employeeRepo.getEmployeeBySir(credentials.username).pipe(
                  switchMap((employeeList) => {
                    const employeeBasic = employeeList.pop();
                    if (!employeeBasic) {
                      return throwError(() => new Error('Empleado no encontrado'));
                    }

                    // Completar datos del empleado
                    return this.employeeRepo.getEmployeeData(employeeBasic).pipe(
                      switchMap((fullDataList) => {
                        const employeeFull = fullDataList.pop();
                        if (!employeeFull) {
                          return throwError(() => new Error('Datos de empleado incompletos'));
                        }
                        return of({ employee: employeeFull, token: authResponse.token });
                      }),
                    );
                  }),
                );
              }),
            );
          }),
        );
      }),
      catchError((error) => throwError(() => error)),
    );
  }
}
