# Plan de Implementación: Menu Principal (Dashboard) — Angular 18

## Contexto y Objetivo
Migrar el componente `MenuPrincipalComponent` del legacy a la nueva arquitectura Angular 18, respetando el `CONTRIBUTING.md` (Clean Architecture, Standalone Components, Signals, `inject()`, etc.). 

El Menu Principal actúa como el **Layout central** de la aplicación tras el login.

---

## Decisiones de Arquitectura Target

Dado que es un componente de orquestación y Layout, su ubicación ideal es dentro del **Core** o un **Feature de Layout**:
```
src/app/
├── core/
│   └── layout/                   ← Nuevo Bounded Context
│       ├── domain/
│       │   └── models/
│       │       └── user-permissions.model.ts  ← Interfaz pura de permisos
│       ├── application/
│       │   └── layout-facade.service.ts       ← Servicio Facade/State con Signals
│       └── presentation/
│           └── menu-principal/
│               ├── menu-principal.component.ts
│               ├── menu-principal.component.html
│               └── menu-principal.component.scss
│
└── shared/
    └── ui/
        ├── navbar/               ← Dummy/Standalone para Navbar
        ├── footer/               ← Dummy/Standalone para Footer
        └── menu/                 ← Dummy/Standalone para Menu central
```

### Reglas a Aplicar del CONTRIBUTING.md
- **Signals:** Reemplazar las 11 variables booleanas sueltas (`perfilAdmCitas`, etc.) por un único Signal computado (`Signal<UserPermissions>`).
- **Inyección:** Uso estricto de `inject()`. No habrá constructor con parámetros.
- **Clean Code:** Extraer la pesada lógica de `permissionsByUser()` a un Facade o Caso de Uso, dejando el componente de UI extremadamente limpio.
- **OnPush:** El componente usará `ChangeDetectionStrategy.OnPush`.

---

## Fases de Implementación

### 🔵 FASE 1 — Domain Layer (Modelos de Permisos)
Definir las interfaces limpias para representar el mapa de permisos del usuario.
- `[NEW]` `core/layout/domain/models/user-permissions.model.ts`
  - Contendrá propiedades estandarizadas: `hasSissAdmin`, `hasCitasAdmin`, etc.

### 🟢 FASE 2 — Shared Components (Dummies)
El componente `menu-principal` asume la existencia de `<app-navbar>`, `<app-footer>` y `<app-menu>`.
- `[NEW]` Crear los 3 componentes como Standalone dentro de `shared/ui/` para evitar errores de compilación, de manera que puedan ser importados directamente. El `app-menu` tendrá sus respectivos `@Output()` para emitir el evento `enviar`.

### 🟡 FASE 3 — Application Layer (Layout Facade)
Centralizar la lógica de evaluación de perfiles en un servicio inyectable.
- `[NEW]` `core/layout/application/layout-facade.service.ts`
  - Obtendrá el usuario actual desde `AuthStateService` (creado en la refactorización previa).
  - Determinará dinámicamente los permisos y los expondrá como un `Computed<UserPermissions>`.
  - Tendrá un método `setMenuSelection(menu: any)` para sustituir la funcionalidad legacy de `MenuService`.

### 🟣 FASE 4 — Presentation Layer (UI)
Crear el componente contenedor Standalone.
- `[NEW]` `core/layout/presentation/menu-principal/menu-principal.component.ts`
- `[NEW]` `core/layout/presentation/menu-principal/menu-principal.component.html`
  - Importar los Shared Components.
  - Pasar eventos usando la sintaxis estándar de Angular.

### ⚪ FASE 5 — Routing (Integración)
Configurar la ruta para que conecte con el trabajo que se hizo previamente.
- `[MODIFY]` `app.routes.ts` para asegurar que `/menu-principal` rutee hacia este nuevo componente y esté protegido por el `authGuard`.

### 🧪 FASE 6 — Testing
- Escribir `menu-principal.component.spec.ts` usando `@testing-library/angular`. Se simularán las emisiones del `<app-menu>` y se comprobará la delegación de permisos.

---

## Decisiones de Arquitectura Tomadas (Respuestas del Usuario)

- **Componentes Compartidos:** Se generarán componentes Standalone "Dummy" vacíos (`<app-navbar>`, `<app-footer>`, `<app-menu>`) para permitir el diseño del Layout.
- **Mapeo de Perfiles:** Se simularán de forma local nombres y códigos fijos representativos dentro de las interfaces, dado que no hay una lista oficial por el momento.
- **Ubicación:** El componente se construirá dentro del Bounded Context de Core: `src/app/core/layout`.
