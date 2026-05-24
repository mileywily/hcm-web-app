import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { IEmployeeRepository } from '../../domain/ports/employee.port';
import { Employee } from '../../domain/models/employee.model';
import { Role } from '../../domain/models/role.model';
import { Profile } from '../../domain/models/profile.model';

@Injectable({ providedIn: 'root' })
export class EmployeeApiMockService implements IEmployeeRepository {
  getUserIdBySir(sir: string): Observable<{ idUsuario: number } | null> {
    if (sir === 'admin') {
      return of({ idUsuario: 1 }).pipe(delay(300));
    }
    return of(null).pipe(delay(300));
  }

  getRolesByUserId(idUser: number): Observable<Role[]> {
    return of([{ id: idUser, nombre: 'Admin' }]).pipe(delay(200));
  }

  getProfilesByUserId(idUser: number): Observable<Profile[]> {
    return of([{ id: idUser, nombre: 'Perfil_Admin' }]).pipe(delay(200));
  }

  getEmployeeBySir(sir: string): Observable<Employee[]> {
    return of([
      { siglado: sir, ci: '12345678', centro_costo: '', descripcion: '', sistema_horario: '' },
    ]).pipe(delay(200));
  }

  getEmployeeData(employee: Employee): Observable<Employee[]> {
    return of([
      {
        ...employee,
        centro_costo: 'CC-01',
        descripcion: 'Administrador del Sistema',
        sistema_horario: 'Diurno',
      },
    ]).pipe(delay(200));
  }
}
