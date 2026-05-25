import { UserPermissions } from '../../app/features/layout/domain/models/user-permissions.model';

export const createMockPermissions = (
  overrides: Partial<UserPermissions> = {},
): UserPermissions => ({
  // Valores por defecto (estado base seguro)
  hasSissAdmin: false,
  hasTaquillaAnalyst: false, // <-- Esta faltaba
  hasCitasAdmin: false,
  hasCitasAnalyst: false,
  hasTriajeAdmin: false,
  hasEstudiosAnalyst: false,
  hasImagenAnalyst: false,
  hasLabAnalyst: false,
  hasElectivasAdmin: false,
  hasQuirurgicoAnalyst: false,
  hasOncologicoAnalyst: false,
  ...overrides,
});
