import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StorageService } from './storage.service';

// ============================================================================
// 1. AISLAMIENTO TOTAL (Interceptar Angular Core y Common)
// ============================================================================
jest.mock('@angular/core', () => {
  const actual = jest.requireActual('@angular/core');
  return {
    ...actual,
    inject: jest.fn(),
  };
});

// Mockeamos la función isPlatformBrowser para controlar el flujo sin depender de Angular
jest.mock('@angular/common', () => ({
  isPlatformBrowser: jest.fn(),
}));

describe('StorageService (SSR & Browser Tests Aislados y Tipados)', () => {
  let service: StorageService;

  // Espías nativos con tipado estricto
  let setItemSpy: jest.SpyInstance<void, [key: string, value: string]>;
  let getItemSpy: jest.SpyInstance<string | null, [key: string]>;
  let removeItemSpy: jest.SpyInstance<void, [key: string]>;

  // Espía del framework con tipado de función
  let isBrowserSpy: jest.MockedFunction<typeof isPlatformBrowser>;

  beforeEach(() => {
    // Arrange: Interceptar el Storage nativo cumpliendo la regla de funciones Void
    setItemSpy = jest.spyOn(Storage.prototype, 'setItem').mockReturnValue(undefined);
    removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem').mockReturnValue(undefined);
    getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);

    // Arrange: Preparar el espía de la plataforma
    isBrowserSpy = isPlatformBrowser as jest.MockedFunction<typeof isPlatformBrowser>;

    // Arrange: Mockear la inyección de PLATFORM_ID usando 'unknown' para seguridad de tipos
    const mockPlatformId = 'mock_platform';
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === PLATFORM_ID) return mockPlatformId;
      throw new Error(`Dependencia no mockeada: ${String(providerTarget)}`);
    });

    // Instanciación pura
    service = new StorageService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA
  // ============================================================================

  describe('Entorno Navegador (isPlatformBrowser = true)', () => {
    beforeEach(() => {
      // Forzamos el flujo del "Navegador"
      isBrowserSpy.mockReturnValue(true);
    });

    it('debe guardar un item en localStorage al llamar setItem', () => {
      service.setItem('test_key', 'test_value');

      expect(isBrowserSpy).toHaveBeenCalledWith('mock_platform');
      expect(setItemSpy).toHaveBeenCalledWith('test_key', 'test_value');
    });

    it('debe retornar el valor de localStorage al llamar getItem', () => {
      getItemSpy.mockReturnValue('stored_value');

      const result = service.getItem('test_key');

      expect(result).toBe('stored_value');
      expect(getItemSpy).toHaveBeenCalledWith('test_key');
    });

    it('debe eliminar un item de localStorage al llamar removeItem', () => {
      service.removeItem('test_key');

      expect(removeItemSpy).toHaveBeenCalledWith('test_key');
    });
  });

  describe('Entorno Servidor / SSR (isPlatformBrowser = false)', () => {
    beforeEach(() => {
      // Forzamos el flujo del "Servidor"
      isBrowserSpy.mockReturnValue(false);
    });

    it('no debe interactuar con localStorage al llamar setItem', () => {
      service.setItem('test_key', 'test_value');

      expect(setItemSpy).not.toHaveBeenCalled();
    });

    it('debe retornar null directamente sin interactuar con localStorage al llamar getItem', () => {
      const result = service.getItem('test_key');

      expect(result).toBeNull();
      expect(getItemSpy).not.toHaveBeenCalled();
    });

    it('no debe interactuar con localStorage al llamar removeItem', () => {
      service.removeItem('test_key');

      expect(removeItemSpy).not.toHaveBeenCalled();
    });
  });
});
