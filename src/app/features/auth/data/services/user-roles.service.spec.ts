import { UserRolesService } from './user-roles.service';
import { Role } from '../../domain/models/role.model';
import { Profile } from '../../domain/models/profile.model';

// ============================================================================
// 1. FACTORÍAS LOCALES (Casteo Seguro de Entidades)
// ============================================================================
const createMockRoles = (): Role[] => {
  // Aplicamos el Double Casting dictado por el DoD para simplificar entidades
  return ['ADMIN', 'USER', 'SISS_ADMIN'] as unknown as Role[];
};

const createMockProfiles = (): Profile[] => {
  return ['PROFILE_MEDICO', 'PROFILE_ANALISTA'] as unknown as Profile[];
};

describe('UserRolesService (Pruebas Aisladas de Infraestructura)', () => {
  let service: UserRolesService;

  // Tipado estricto para los espías nativos
  let setItemSpy: jest.SpyInstance<void, [key: string, value: string]>;
  let removeItemSpy: jest.SpyInstance<void, [key: string]>;

  beforeEach(() => {
    // Arrange: Interceptamos el Storage nativo del navegador antes de crear el servicio
    // Usamos .mockImplementation(() => {}) para evitar que se escriba basura real en la memoria de Jest
    setItemSpy = jest.spyOn(Storage.prototype, 'setItem').mockReturnValue(undefined);
    removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem').mockReturnValue(undefined);

    // Arrange: Instanciación pura, sin TestBed ni mocks de inyección porque no los usa
    service = new UserRolesService();
  });

  afterEach(() => {
    // Es vital limpiar los espías globales para no contaminar otras pruebas
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA
  // ============================================================================

  describe('saveRoles()', () => {
    it('debe serializar los roles y guardarlos en localStorage con la llave auth_roles', () => {
      // Arrange
      const mockRoles = createMockRoles();

      // Act
      service.saveRoles(mockRoles);

      // Assert
      expect(setItemSpy).toHaveBeenCalledTimes(1);
      expect(setItemSpy).toHaveBeenCalledWith('auth_roles', JSON.stringify(mockRoles));
    });
  });

  describe('saveProfiles()', () => {
    it('debe serializar los perfiles y guardarlos en localStorage con la llave auth_profiles', () => {
      // Arrange
      const mockProfiles = createMockProfiles();

      // Act
      service.saveProfiles(mockProfiles);

      // Assert
      expect(setItemSpy).toHaveBeenCalledTimes(1);
      expect(setItemSpy).toHaveBeenCalledWith('auth_profiles', JSON.stringify(mockProfiles));
    });
  });

  describe('clearRolesAndProfiles()', () => {
    it('debe eliminar explícitamente ambas llaves del localStorage', () => {
      // Act
      service.clearRolesAndProfiles();

      // Assert
      expect(removeItemSpy).toHaveBeenCalledTimes(2);
      expect(removeItemSpy).toHaveBeenNthCalledWith(1, 'auth_roles');
      expect(removeItemSpy).toHaveBeenNthCalledWith(2, 'auth_profiles');
    });
  });
});
