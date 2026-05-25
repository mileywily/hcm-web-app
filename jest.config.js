module.exports = {
  preset: 'jest-preset-angular',
  // Validado para Angular 18: tratar todo como ESM
  extensionsToTreatAsEsm: ['.ts'],
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],

  // ESTO es lo único que necesitas para los módulos ESM (testing-library)
  transformIgnorePatterns: [
    'node_modules/(?!@testing-library/angular|@testing-library/dom|.*\\.mjs$)',
    'node_modules/(?!@faker-js/faker|.*\\.mjs$)'
  ],



  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/',
    '<rootDir>/old/',
    '<rootDir>/e2e/',
    'node_modules/(?!@faker-js/faker/.*)'
  ],
  modulePathIgnorePatterns: [
    '<rootDir>/old/'
  ],
  moduleNameMapper: {
    '^@testing/(.*)$': '<rootDir>/src/testing/$1'
  }
  ,
  transform: {
    '^.+\\.(ts|js|mjs|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ]
  },

  coveragePathIgnorePatterns: [
    // 1. Ignorar la carpeta de testing, mocks y factorías por completo
    // ... las reglas que agregamos anteriormente ...
    '<rootDir>/src/testing/',
    '<rootDir>/src/.*\\.mock\\.ts$',
    '<rootDir>/src/.*\\.factory\\.ts$',

    // 2. Ignorar archivos de tipado estricto e interfaces (no tienen lógica ejecutable)
    '<rootDir>/src/.*\\.interface\\.ts$',
    '<rootDir>/src/.*\\.model\\.ts$',
    '<rootDir>/src/.*\\.type\\.ts$',

    // 3. Ignorar archivos de configuración o módulos de Angular (opcional pero recomendado)
    '<rootDir>/src/.*\\.module\\.ts$',
    '<rootDir>/src/main\\.ts$',
    '<rootDir>/src/app/app\\.config\\.ts$',
    '<rootDir>/src/app/app\\.routes\\.ts$',

    // 1. Archivos de configuración del servidor SSR
    '<rootDir>/src/.*\\.server\\.ts$',

    // 2. Archivos de definición de rutas
    '<rootDir>/src/.*\\.routes\\.ts$',

    // 3. Tus servicios mock específicos en la capa de datos
    '<rootDir>/src/.*-mock\\.service\\.ts$',
  ],

  // Adicional: Asegúrate de que Jest solo recolecte cobertura de archivos .ts
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts', // Ignorar definiciones de tipo globales
  ],
};
