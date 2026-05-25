# Tareas de Refactorización a Angular 18
- [x] Actualización de Core  ng version
- [x] Actualización de Core  nvm install 20
- [x] Actualización de Core nvm use 20.20.2
- [x]  nvm on
- [x]  npm install primeng@18.0.0 primeicons@7.0.0 --save-exact
- [x]  npm install --save-dev jest@30.0.0 jest-preset-angular@14.0.0 @testing-library/angular@17.0.0 @types/jest@30.0.0 --fix --legacy-peer-deps
- [x]  npx ng add @angular-eslint/schematics --skip-confirmation --interactive false
- [x]  npm install --save-dev prettier eslint-config-prettier eslint-plugin-prettier
- [x]  npm audit fix --force
- [x] npm install --save-dev typescript-eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
- [x] Remove-Item -Recurse -Force node_modules
# Eliminar la carpeta de dependencias y el lockfile
- [x] Remove-Item -Recurse -Force node_modules 
- [x] del package-lock.json
- [x] npm cache clean --force
- [x] npm install


# Limpiar caché de npm
- [x] npm cache clean --force

# Reinstalar con las versiones corregidas
- [x]  npm install
- [x]  npm audit fix --dry-run
# Validar la integridad del proyecto y las dependencias instaladas
- [x] npm list jest jest-preset-angular
- [x] npm start   # o: ng serve
- [x] npm run test -- --coverage
- [x] npm run e2e
- [x] npx playwright show-report
- [x] npm test -- app.component.spec.ts --no-coverage
-- ver pasos de CI.YML EN github/workflows 
--npm install --save-dev @faker-js/faker
npm run coverage   




