# Seguimiento de Tareas: Migración de Menu Principal

- `[x]` **Fase 1: Domain Layer (Modelos de Permisos)**
  - `[x]` Crear `core/layout/domain/models/user-permissions.model.ts`

- `[x]` **Fase 2: Shared Components (Dummies)**
  - `[x]` Crear Dummy `<app-navbar>` en `shared/ui/navbar/navbar.component.ts`
  - `[x]` Crear Dummy `<app-footer>` en `shared/ui/footer/footer.component.ts`
  - `[x]` Crear Dummy `<app-menu>` en `shared/ui/menu/menu.component.ts` (con `@Output()` para eventos)

- `[x]` **Fase 3: Application Layer (Layout Facade)**
  - `[x]` Crear `core/layout/application/layout-facade.service.ts` con mapeo lógico y Signals de permisos.

- `[x]` **Fase 4: Presentation Layer (UI Menu Principal)**
  - `[x]` Crear `core/layout/presentation/menu-principal/menu-principal.component.ts` (Standalone, OnPush)
  - `[x]` Crear `core/layout/presentation/menu-principal/menu-principal.component.html` (Incluir Navbar, Menu, Footer)
  - `[x]` Crear `core/layout/presentation/menu-principal/menu-principal.component.scss`

- `[x]` **Fase 5: Routing (Integración)**
  - `[x]` Modificar `app.routes.ts` u otro archivo relevante para montar la ruta de Layout principal.

- `[x]` **Fase 6: Testing**
  - `[x]` Escribir pruebas unitarias con `@testing-library/angular` en `menu-principal.component.spec.ts`.
