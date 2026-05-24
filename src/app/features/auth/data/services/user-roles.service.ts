import { Injectable } from '@angular/core';
import { Role } from '../../domain/models/role.model';
import { Profile } from '../../domain/models/profile.model';

@Injectable({ providedIn: 'root' })
export class UserRolesService {
  private readonly ROLES_KEY = 'auth_roles';
  private readonly PROFILES_KEY = 'auth_profiles';

  saveRoles(roles: Role[]): void {
    localStorage.setItem(this.ROLES_KEY, JSON.stringify(roles));
  }

  saveProfiles(profiles: Profile[]): void {
    localStorage.setItem(this.PROFILES_KEY, JSON.stringify(profiles));
  }

  clearRolesAndProfiles(): void {
    localStorage.removeItem(this.ROLES_KEY);
    localStorage.removeItem(this.PROFILES_KEY);
  }
}
