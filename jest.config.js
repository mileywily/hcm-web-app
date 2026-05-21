module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],

  // ESTO es lo único que necesitas para los módulos ESM (testing-library)
  transformIgnorePatterns: [
    'node_modules/(?!@testing-library/angular|@testing-library/dom|.*\\.mjs$)'
  ],

  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/',
    '<rootDir>/old/',
    '<rootDir>/e2e/'
  ],
  modulePathIgnorePatterns: [
    '<rootDir>/old/'
  ],
};
