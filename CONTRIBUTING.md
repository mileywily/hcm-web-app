\# CONTRIBUTING.md



\# HCM-Front: Engineering \& Clean Code Standards



Este proyecto sigue estándares estrictos de \*\*Clean Architecture\*\*, \*\*SOLID\*\* y \*\*desarrollo moderno\*\*. Todo desarrollador o asistente de IA debe seguir estas guías para garantizar la mantenibilidad y calidad profesional.



Mi entorno actual: Angular 18.2.x, PrimeNG 18+, TypeScript 5.5+, ESLint 9+, Jest 30+, @testing-library/angular 16+.



\## 1. Arquitectura y Fronteras (Clean Architecture)

HCM-Front: Engineering \& Clean Code Standards



Este proyecto sigue estándares estrictos de \*\*Clean Architecture\*\*, \*\*SOLID\*\* y \*\*desarrollo moderno\*\*. Todo desarrollador o asistente de IA debe seguir estas guías.



\## 1. Estructura de Capas (Clean Architecture)

El proyecto utiliza una estructura de capas estricta. Todo nuevo componente debe respetar esta jerarquía:

\* \*\*/Core:\*\* Modelos de dominio (interfaces puras), servicios singleton globales. \*\*Regla:\*\* Círculo interno, cero dependencias.

\* \*\*/Features:\*\* Smart Components (gestión de estado, inyección de servicios).

\* \*\*/Shared:\*\* Componentes UI presentacionales (`dumb components`). \*\*Regla:\*\* Solo @Input/@Output, prohibido inyectar servicios.

\* \*\*/Data:\*\* Infraestructura, servicios API (`HttpClient`) y Mappers. \*\*Regla:\*\* Responsable de transformar datos crudos de la API al Modelo de Dominio.

\* \*\*Regla de Frontera:\*\* La comunicación entre capas es exclusiva mediante \*\*DTOs\*\*.

src/

└── app/

&#x20;   ├── core/                # Interfaces globales, Entidades base, Guards, Interceptors

&#x20;   ├── shared/              # UI Presentacional (SharedModule)

&#x20;   ├── features/            # Módulos de negocio (Bounded Contexts)

&#x20;       ├── payroll/

&#x20;       │   ├── domain/      # Entidades (Empleado, Saldo) - Capa Interna

&#x20;       │   ├── application/ # Casos de Uso (RecalcularSaldoService) - Capa Intermedia

&#x20;       │   ├── data/        # Repositorios, Mappers, API Services - Capa Externa

&#x20;       │   └── presentation/# Smart Components

&#x20;       └── hcm-recruitment/

&#x20;           ├── ... (misma estructura)



Reglas de Interacción entre Módulos:



Aislamiento: Un módulo (Features) nunca debe importar código directamente de otro módulo.



Intercomunicación: Si el módulo A necesita datos del módulo B, debe hacerse a través de interfaces definidas en /core o mediante un Event Bus centralizado.



Core Compartido: Solo los modelos de dominio, configuraciones globales y utilidades transversales (Logging, Auth) residen en /core.



DTOs de Frontera: La comunicación entre módulos siempre debe usar DTOs específicos para evitar el acoplamiento de entidades.



Regla de Crecimiento: Si un módulo supera las 500 líneas de lógica, es obligatorio extraerlo a una Librería de Angular (ng generate library) para forzar la separación de dependencias mediante el sistema de paquetes.

\## 2. Principios de Diseño

\* \*\*SOLID:\*\* \* \*\*S (SRP):\*\* Clases y componentes con una única razón de cambio. Refactorizar si superan 200 líneas.

&#x20; \* \*\*O (OCP):\*\* Extensión mediante patrones (Strategy/Decorator), no modificación.

&#x20; \* \*\*L (LSP):\*\* Sustituibilidad de subtipos.

&#x20; \* \*\*I (ISP):\*\* Interfaces específicas por cliente.

&#x20; \* \*\*D (DIP):\*\* Depender de abstracciones (Interfaces), no de implementaciones.

\* \*\*DRY:\*\* Extract duplicated logic into reusable Services or Shared components. Refactorizar al tercer uso.

\* \*\*Signals para estado local y reactividad; uso equilibrado de RxJS para flujos asíncronos.

\* \*\*Control flow moderno (@if, @for) y uso de @defer/lazy loading para optimizar performance.

\* \*\*ChangeDetectionStrategy.OnPush y patrones para optimizar change detection.

\* \*\*Interceptores HTTP, guards y manejo de errores global.

\* \*\* Aplicar OWASP lado cliente: mitigación de XSS, CSRF, exposición de datos sensibles. - Usar correctamente sanitización, CSP, tokens y manejo seguro de sesiones. - Asegurar HTTPS/TLS y manejo cuidadoso de información sensible en la UI.



\## 3. Stack Tecnológico (Zero-Legacy)

\* \*\*Angular 18+:\*\* Uso obligatorio de `Standalone Components` y `@angular/ssr` con `Hydration`.

\* \*\*PrimeNG 18+:\*\* Uso exclusivo de `@primeng/themes` y `providePrimeNG`. Prohibido el CSS legacy (`primeng/resources/...`).

\* \*\*Inyección:\*\* Usar `inject(Service)`. Prohibido el constructor injection.

\* \*\*Reactividad:\*\* Priorizar \*\*Signals\*\* para el estado. RxJS queda restringido a flujos asíncronos complejos.

\* \*\*Tipado Estricto:\*\* \*\*Prohibido `any`\*\*. Usar `unknown` o \*\*Genéricos `<T>`\*\* para garantizar la seguridad de tipos.



\## 4. Calidad, Testing y DoD

\* \*\*Testing:\*\* Uso exclusivo de `@testing-library/angular`. Evitar `TestBed` manual.

\* \*\*Genera un test para cada componente usando exclusivamente @testing-library/angular.

\* \*\*Reglas de oro de valor:.

\* \*\*No pruebes la implementación: Queda estrictamente prohibido probar propiedades internas, selectores CSS de bajo nivel o metadatos del framework (\_\_annotations\_\_, \* \*\*fixture.componentInstance.variable).Prueba el comportamiento observable por el usuario (UI).

\* \*\*Simulación Realista: Usa userEvent para interactuar con la UI (clics, escritura) y screen para buscar elementos por role, label o text, nunca por selectores CSS complejos.

\* \*\*Integración: Si el componente tiene lógica, inyecta mocks tipados de servicios, pero valida el resultado observable en la UI (Signals, cambios de texto o visibilidad).

\* \*\*Signals: Verifica que los cambios de estado (Signals) se reflejen en la UI tras las interacciones.

\* \*\*No incluyas pruebas sobre la estructura interna del DOM (ej. querySelector de elementos internos de Angular) ni sobre las propiedades privadas/internas del componente (ej. \* \* \* \* \*\*componentInstance.variable). Las pruebas deben basarse exclusivamente en lo que el usuario observa (Accesibilidad, Roles ARIA, Contenido visible) usando getByRole, getByLabelText,  \* \*\*getByText y userEvent. Si el componente tiene lógica de negocio, \* \*\*inyecta el servicio y valida el resultado en la UI, no el estado interno de la clase.

\* \*\*Clean Code: Aplica beforeEach para centralizar la configuración (render) y eliminar la redundancia (DRY). Todo test debe ser conciso, centrado en la intención (comportamiento) y no en \* \*\*la infraestructura.

\* \*\*Cero Humo: Si una prueba solo verifica que un componente "se crea", es considerada "humo" y debe ser reemplazada por una prueba de comportamiento real o eliminada.

Manejo de Asincronía Moderno (Prohibido fakeAsync): Queda estrictamente prohibido el uso de fakeAsync, tick() o flush() de Angular. Para evaluar flujos asíncronos (RxJS, Promesas o Signals deferidos), la IA debe utilizar exclusivamente waitFor o las consultas asíncronas findByRole / findByText de @testing-library/angular.

Fronteras de Mocking (Cero Espionaje Interno): Está prohibido hacer jest.spyOn sobre métodos privados o públicos del propio componente que se está probando. Solo se permite mockear las dependencias externas inyectadas (Use Cases, Facades, Services) usando jest.fn() o retornando Observables estáticos (of(), throwError()).

Estado Inicial Explícito: La IA debe inicializar el estado de los mocks antes de la primera detección de cambios en el bloque Arrange. No debe confiar en que el componente resuelva undefined graciosamente si la arquitectura exige datos.

\* \*\*Toda prueba E2E o de integración generada debe utilizar el Page Object Model (POM) si el flujo involucra más de 3 interacciones, y debe utilizar selectores basados en Roles ARIA. Queda \* \*\*prohibido el uso de selectores CSS basados en clases o IDs de estilo.
Al solicitar la creación de pruebas unitarias o E2E, la IA debe actuar como el "Usuario Final". Debe estructurar su código mentalmente respondiendo a: 1. ¿Qué ve el usuario? 2. ¿Qué datos ingresa? 3. ¿Qué botón presiona? 4. ¿Qué cambio observable espera? Cualquier código generado que no responda a este flujo debe ser descartado antes de la respuesta.
Agrega estas reglas para evitar la "navegación fantasma" y garantizar que las pruebas E2E sean herméticas y resilientes:

Pruebas Herméticas (Network Interception): Queda prohibido escribir pruebas E2E que dependan de un backend vivo o base de datos poblada. La IA debe utilizar obligatoriamente page.route('/*', ...) para interceptar las peticiones HTTP (REST/GraphQL) y devolver respuestas simuladas utilizando las Factorías de Datos del proyecto.

Tolerancia Cero a Tiempos Muertos (Anti-Flakiness): Está estrictamente prohibido el uso de esperas duras como page.waitForTimeout(). La IA debe depender exclusivamente de las aserciones web-first de Playwright (ej. await expect(locator).toBeVisible()) que incluyen auto-reintento dinámico.

Separación de Responsabilidades en POM: El Page Object Model (POM) debe contener únicamente Localizadores (Locators) y Acciones (Actions). Queda estrictamente prohibido colocar aserciones (expect) dentro de las clases del POM. Las aserciones pertenecen exclusivamente al archivo .spec.ts.

Interacción Orgánica (Eventos Nativos): Si un componente (ej. PrimeNG) requiere validación por pérdida de foco, la IA debe incluir comandos de teclado orgánicos como await locator.press('Tab') en lugar de invocar eventos directamente sobre el DOM.

\* \*\*Estrategia de Testing: Test Data Factories

\* \*\*Para garantizar pruebas unitarias y de integración resilientes, escalables y desacopladas de los datos, queda estrictamente prohibido el uso de valores "arcodeados" (hardcoded) en los \* \*\*archivos .spec.ts o .cy.ts. En su lugar, se debe utilizar el patrón Test Data Factory.

\* \*\*Reglas Estrictas de Accesibilidad (a11y) y Resolución de UI:\*\*

&#x20; \* \*\*Cero Redundancia ARIA:\*\* Queda estrictamente prohibido asignar un atributo `aria-label` a un elemento que ya cuenta con un `<label>` visual correctamente vinculado. Esto evita la duplicidad de anuncios en lectores de pantalla y previene errores de colisión (`Found multiple elements`) al buscar por `screen.getByLabelText` en los tests.

&#x20; \* \*\*Vinculación en Componentes de Terceros:\*\* Al trabajar con componentes complejos (ej. PrimeNG), el `<label>` externo debe vincularse al input interno utilizando las propiedades nativas de la librería (como `inputId`). El uso del atributo `id` estándar queda reservado exclusivamente para elementos HTML nativos (como `<input>` o `<select>`).

\* \*\*Reglas de implementación:



\* \*\*Ubicación de Factories:



\* \*\*Compartidas: Las factorías transversales (usuarios, configuraciones globales, objetos de sesión) deben residir en src/testing/factories/.



\* \*\*Dominio Específico: Las factorías que modelan entidades exclusivas de un módulo deben residir en src/app/features/\[modulo]/testing/.

\* \*\*Patrón de Creación: Todas las factorías deben exponer una función que permita sobrescribir valores mediante parámetros (overrides) para facilitar la configuración de escenarios \* \*\*específicos:



\* \*\*TypeScript

\* \*\*// Ejemplo de implementación estándar

\* \*\*export const createMockUser = (overrides = {}) => ({

\* \*\*  username: faker.internet.userName(),

\* \*\*  // ... propiedades por defecto

\* \*\*  ...overrides

\* \*\*});

\* \*\*Independencia de Test: Cada bloque it es responsable de invocar su factoría. Los datos generados deben ser locales al test para evitar el acoplamiento y asegurar la ejecución paralela \* \*\*y aislada.



\* \*\*Uso de Aliases: Para mantener la limpieza en los imports, utilice siempre los path aliases configurados en tsconfig.json:



\* \*\*import { createMockUser } from '@testing/factories/auth-data.factory';



\* \*\*Definition of Done (DoD):\*\*

&#x20; 1. Cobertura de tests unitarios > 80%.

&#x20; 2. Cumplimiento de reglas `ESLint` 9+ y `Prettier`.

&#x20; 3. Documentación (Swagger/ADR) actualizada.

\* \*\*Boy Scout Rule:\*\* Deja el código más limpio de como lo encontraste.

* **Tipado Estricto en Mocks (Resolución de Conflictos TS):** Queda estrictamente prohibido el uso de `any` para sortear errores de compilación (`ts(2322)`) al momento de crear mocks. La IA y los desarrolladores deben aplicar estas dos técnicas:
  1. **Tipado de Funciones Espía:** Al declarar la estructura de un servicio mockeado, se debe utilizar `jest.MockedFunction<Clase['metodo']>` en lugar de `jest.fn()`. Esto asegura que TypeScript preserve la firma original y exponga métodos como `.mockReturnValue()`.
  2. **Casteo Seguro de Entidades (Double Casting):** Cuando se simulan retornos de entidades de dominio complejas y el test solo requiere un subconjunto de propiedades (o simplificaciones como strings), se debe aplicar un casteo de doble paso usando `as unknown as TipoDestino` (ej. `['ADMIN'] as unknown as Role[]`). Esto satisface al compilador sin violar la seguridad de tipos.
* **Mocks de Funciones Void (Linter Compliance):** Para cumplir estrictamente con la regla `@typescript-eslint/no-empty-function`, los asistentes de IA y desarrolladores tienen prohibido generar bloques vacíos como `.mockImplementation(() => {})` al simular métodos nativos o servicios que no retornan valor (ej. `localStorage.setItem`). Se debe utilizar obligatoriamente `.mockReturnValue(undefined)` para garantizar que el compilador de TypeScript y el linter pasen exitosamente en los pipelines de CI/CD.
\## 5. Gobernanza Técnica y Ética

\* \*\*ADR (Architecture Decision Record):\*\* Obligatorio registrar toda decisión arquitectónica significativa en `/docs/adr`.

\* \*\*Technical Debt Log:\*\* Todo atajo técnico tomado bajo presión debe registrarse en el \*Log de Deuda Técnica\* para su refactorización inmediata.

\* \*\*Estimaciones:\*\* No dar fechas exactas. Usar la \*\*Matriz PERT\*\* (Optimista, Nominal, Pesimista).



\## 6. AI Interaction Directive

Para maximizar la productividad al usar asistentes de IA:

\* \*\*Generic-First:\*\* Priorizar `<T>` en funciones y servicios.

\* \*\*Proactive Warning:\*\* Si una solicitud o solución contraviene SOLID, Clean Architecture o este estándar, la IA debe advertir antes de proceder.

