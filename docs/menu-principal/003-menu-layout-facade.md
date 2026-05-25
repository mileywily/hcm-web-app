# ADR 003: Uso de Patrón Facade y Signals para Permisos en Layout

## Contexto
El componente `MenuPrincipalComponent` legacy poseía 11 booleanos distintos para habilitar u ocultar opciones en la interfaz y gestionaba la inyección de múltiples servicios de negocio directamente (PerfilesService, UserRolesService, etc.).

## Decisión
Se decidió implementar el patrón **Facade** (`LayoutFacadeService`) ubicado en `core/layout/application/` combinado con el sistema de **Signals/Computed** para la evaluación reactiva de permisos del usuario logueado, extrayendo la lógica del componente visual.

## Consecuencias
- **Positivas**: El componente visual (`menu-principal.component.ts`) queda completamente limpio, limitándose a una sola inyección (`LayoutFacadeService`). La evaluación de los 11 perfiles es instantánea y automática mediante la función `computed()`, reaccionando a cualquier cambio en el estado de sesión sin requerir costosas subscripciones RxJS (`subscribe`).
- **Negativas**: Añade un nivel de abstracción arquitectónica (el Facade) que obliga a los nuevos desarrolladores a buscar la lógica de negocio fuera del componente presentacional.
