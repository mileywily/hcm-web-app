# ADR 001: Arquitectura Limpia para el Módulo de Autenticación

## Contexto
El componente legacy de login (`login.component.ts` con 155 líneas) acumulaba múltiples responsabilidades: gestión de UI, llamadas directas a 3 servicios HTTP distintos, almacenamiento en LocalStorage, y lógica de enrutamiento. Esto dificultaba su mantenibilidad y violaba el SRP.

## Decisión
Se decidió implementar Clean Architecture para la feature de Login. 

## Consecuencias
- **Positivas**: Separación clara de responsabilidades en `Domain` (Modelos e interfaces puras), `Data` (Mappers y servicios de red), `Application` (Caso de uso que orquesta el flujo) y `Presentation` (Componente UI Standalone). Alta testabilidad con `@testing-library/angular`.
- **Negativas**: Mayor cantidad inicial de archivos generados, pero con un diseño preparado para futuras expansiones.
