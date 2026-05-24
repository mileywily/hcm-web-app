import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';
import { Role } from '../models/role.model';
import { Profile } from '../models/profile.model';

export interface IEmployeeRepository {
  getUserIdBySir(sir: string): Observable<{ idUsuario: number } | null>;
  getRolesByUserId(idUser: number): Observable<Role[]>;
  getProfilesByUserId(idUser: number): Observable<Profile[]>;
  getEmployeeBySir(sir: string): Observable<Employee[]>;
  getEmployeeData(employee: Employee): Observable<Employee[]>;
}
