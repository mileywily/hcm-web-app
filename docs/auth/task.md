# Seguimiento de Tareas: Migración de Login a Angular 18

- `[x]` **Fase 1: Domain Layer (Modelos e Interfaces)**
  - `[x]` Crear `models/credentials.model.ts`
  - `[x]` Crear `models/employee.model.ts`
  - `[x]` Crear `models/role.model.ts`
  - `[x]` Crear `models/profile.model.ts`
  - `[x]` Crear `ports/auth.port.ts`
  - `[x]` Crear `ports/employee.port.ts`

- `[x]` **Fase 2: Data Layer (DTOs, Mappers, Servicios Mock)**
  - `[x]` Crear `dtos/login-response.dto.ts`
  - `[x]` Crear `dtos/user-id.dto.ts`
  - `[x]` Crear `dtos/employee.dto.ts`
  - `[x]` Crear Mocks para los repositorios (`LdapAuthMockService`, `EmployeeApiMockService`)
  - `[x]` Implementar gestión de localStorage (`UserRolesService`)

- `[x]` **Fase 3: Application Layer (Caso de Uso)**
  - `[x]` Crear `use-cases/login.use-case.ts` con flujos RxJS (`forkJoin`)

- `[x]` **Fase 4: Core Auth State**
  - `[x]` Crear `core/auth/auth-state.service.ts` usando Signals y JWT
  - `[x]` Crear `core/auth/auth.guard.ts`

- `[x]` **Fase 5: Presentation Layer (UI Component)**
  - `[x]` Crear `login.component.ts` (Standalone, OnPush, Signals)
  - `[x]` Crear `login.component.html` (Control flow moderno, PrimeNG 18)
  - `[x]` Crear estilos en `login.component.scss`

- `[x]` **Fase 6: Routing**
  - `[x]` Crear `features/auth/presentation/auth.routes.ts`
  - `[x]` (Opcional) Configurar ruteo si hay un `app.routes.ts`

- `[x]` **Fase 7: Testing**
  - `[x]` Configurar y escribir tests en `login.component.spec.ts`

- `[x]` **Fase 8: Gobernanza (ADR)**
  - `[x]` Escribir `001-login-clean-architecture.md`
  - `[x]` Escribir `002-signals-over-rxjs-login.md`
