1. Estructura de Commits (Convención Angular)
Dado que usas Angular 18+, seguir la convención conventional-commits hará que tu historial de Git sea legible y profesional. Te recomiendo organizar tus cambios en commits separados:

docs(testing): Para el CONTRIBUTING.md actualizado y el ADR-001.md.

test(core): Para los archivos .spec.ts de los guards, servicios de auth y storage.

test(features): Para los archivos .spec.ts de los casos de uso y componentes de layout.

2. Checklist antes de subir
Antes de hacer git push, asegúrate de que tu entorno esté limpio para que el pipeline de integración continua (CI) pase sin problemas:

Validación de linting: Ejecuta npm run lint para asegurar que tus correcciones de @typescript-eslint/no-empty-function están perfectas.

Verificación de cobertura: Ejecuta npm run test --coverage una última vez. Con ese 100% que logramos, tendrás la tranquilidad de que tu código está blindado.

Clean-up: Elimina cualquier archivo temporal o console.log que pudiera haber quedado durante el desarrollo de las pruebas.

3. Recomendación para el mensaje de Pull Request (PR)
Cuando abras tu Pull Request en GitHub, te sugiero un mensaje claro para que cualquier colaborador (o tú mismo en el futuro) sepa exactamente qué cambió:

Título: feat: document testing standards and achieve 100% coverage

Descripción:

Cambios:

Documentación técnica (ADR-001) y actualización de estándares (CONTRIBUTING.md).

Implementación de pruebas unitarias aisladas (cero TestBed) para toda la lógica de negocio, servicios y guards.

Configuración de reportes de cobertura eliminando el ruido de archivos de configuración y mocks.

Estado: 100% de cobertura en archivos críticos.

Reglas aplicadas: Estándar de tipado estricto, uso de factorías y mocks de funciones void.

¿Necesitas ayuda con algún comando específico de Git o prefieres que revisemos alguna otra configuración de tu pipeline de GitHub Actions antes de subir los archivos?
