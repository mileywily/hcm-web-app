# ADR 002: Uso de Signals vs RxJS en el Login

## Contexto
El archivo `CONTRIBUTING.md` exige priorizar Signals para el estado local y restringir RxJS a flujos asíncronos complejos.

## Decisión
En el componente `LoginComponent`, se adoptó el uso de Signals para variables de estado (`isLoading`, `errorMessage`, `isSubmitted`). Sin embargo, el flujo de llamadas secuenciales y paralelas del proceso de autenticación en `LoginUseCase` se maneja exclusivamente con RxJS (`switchMap`, `forkJoin`).

## Consecuencias
- **Positivas**: Reactividad sincrónica predecible en la vista (adiós al `async` pipe en templates para variables de estado local) manteniendo la robustez de RxJS para el control asincrónico y el manejo de errores.
- **Negativas**: El desarrollador debe conocer tanto el modelo conceptual de Signals como el de RxJS, y comprender en qué capa se debe aplicar cada uno (RxJS en Application Layer, Signals en Presentation Layer).
