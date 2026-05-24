# Plan de Implementación: Configuración de Rutas (Login como Página Principal)

## Objetivo
Establecer el componente de Autenticación (Login) como la página principal por defecto (`/`) de la aplicación Angular 18, asegurando que cualquier acceso a la raíz de la aplicación redirija al formulario de ingreso.

## Contexto Actual
El archivo de rutas global `src/app/app.routes.ts` se encuentra vacío:
```typescript
export const routes: Routes = [];
```

Ya hemos creado las rutas del módulo de autenticación en `src/app/features/auth/presentation/auth.routes.ts` que apuntan a nuestro `LoginComponent`.

## Proposed Changes

### [MODIFY] [app.routes.ts](file:///C:/POSTULACIONES/hcm-front/src/app/app.routes.ts)

Se actualizará el arreglo de rutas principales para implementar **Lazy Loading** (Carga Perezosa) del módulo de autenticación y redirecciones por defecto, respetando las mejores prácticas de Angular 18:

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  // 1. Redirigir la raíz ('') hacia la ruta de login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  
  // 2. Cargar el módulo de Login de forma perezosa (Lazy Loading)
  {
    path: 'login',
    loadChildren: () => import('./features/auth/presentation/auth.routes').then(m => m.AUTH_ROUTES)
  },

  // 3. Ruta comodín (Wildcard) para atrapar URLs inválidas y redirigirlas al login
  {
    path: '**',
    redirectTo: 'login'
  }
];
```

## User Review Required

> [!IMPORTANT]
> Se ha incluido una ruta comodín (`**`) para redirigir URLs inexistentes al login. También se redirige la raíz vacía (`''`) a `/login`. ¿Estás de acuerdo con este flujo o prefieres que la ruta raíz cargue directamente el componente de login sin cambiar la URL a `/login`?

## Verification Plan

### Manual Verification
Una vez aplicados los cambios, al ejecutar la aplicación con `npm start` (o `ng serve`), abrir `http://localhost:4200/` en el navegador deberá cambiar automáticamente la URL a `http://localhost:4200/login` y mostrar el componente de inicio de sesión que desarrollamos previamente.
