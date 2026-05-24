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
};
