# Resumen de Migración: Menú Principal (Layout) a Angular 18

Hemos finalizado la migración completa del componente `MenuPrincipalComponent` desde el código legacy hacia una arquitectura moderna, limpia y altamente mantenible, siguiendo en su totalidad los principios dictados en el `CONTRIBUTING.md`.

## Resumen Arquitectónico (Core Layout)

Decidimos estructurar este componente bajo `src/app/core/layout` dado que representa el esqueleto o contenedor principal de la aplicación tras el inicio de sesión. 

### 1. 🔵 Domain Layer (Modelos de Permisos)
- **Interfaz Única:** En lugar de lidiar con decenas de variables de estado de tipo `boolean` esparcidas por todo el componente, creamos el modelo estricto `UserPermissions` que engloba de manera clara todos los permisos de los diferentes departamentos (SISS, Taquilla, Citas, Triaje, Estudios, etc.).

### 2. 🟢 Shared Components (Dummies)
- **Dummies Standalone:** Para garantizar que el Layout principal funcione, creé versiones `Standalone` mínimas para la Navbar (`<app-navbar>`), el Footer (`<app-footer>`) y el Menú lateral/central (`<app-menu>`).
- Ubicación: `/shared/ui/navbar/`, `/shared/ui/footer/`, `/shared/ui/menu/`.

### 3. 🟡 Application Layer (Layout Facade)
- **Centralización Lógica:** Creamos el servicio `LayoutFacadeService`. Todo el código extenso y complejo del legacy encargado de interrogar a distintos servicios (`PerfilesService`, `UserRolesService`) para armar los booleanos de permiso ha sido encapsulado en este servicio.
- **Signals y Computed:** Implementamos la validación de perfiles usando una función `computed()` basada en la sesión actual (`AuthStateService`), que recalcula automáticamente los permisos de forma nativa sin requerir subscripciones.
- La delegación del evento de menú (seleccionar "citas", "triaje") ahora también vive aquí, aislada de la vista.

### 4. 🟣 Presentation Layer (Menu Principal UI)
- El `MenuPrincipalComponent` es ahora un componente **Standalone**, **OnPush**, extremadamente limpio.
- Ya no contiene lógica de negocio, ni if-else masivos, ni lógica de inyección pesada, limitándose únicamente a conectar la vista HTML con el `LayoutFacadeService` a través de un único `inject()`.

### 5. ⚪ Enrutamiento (Integración)
- El menú se montó sobre el enrutador principal en `app.routes.ts` apuntando al sub-archivo de rutas del layout (`layout.routes.ts`). 
- **Lazy Loading**: El módulo completo se carga por demanda.
- **Protección**: Apliqué el `authGuard` para proteger directamente el acceso a `/menu-principal`.

### 6. 🧪 Testing (`@testing-library/angular`)
- Realizamos pruebas unitarias modernas con `userEvent` orientadas a validar el comportamiento que percibe el usuario. Se mockeó la fachada de permisos (`LayoutFacadeService`) para validar cómo los botones del menú se deshabilitan y habilitan dependiendo de los roles del empleado simulado.

---

> [!TIP]
> **Próximos Pasos**: El sistema de perfiles actualmente usa un escenario de validación (Mock) muy simple en el *Facade*, asumiendo que el usuario tiene permisos por defecto. Cuando dispongas del catálogo exacto de los códigos de los 11 roles (y su lógica condicional exacta para cada servicio real), bastará con modificar **únicamente** la función `computed` dentro del `layout-facade.service.ts`. Ni el componente HTML ni sus tests tendrán que verse afectados por esos cambios.
