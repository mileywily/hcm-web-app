# HcmWebApp

Este proyecto es la interfaz de gestión de capital humano diseñada bajo los estándares de Clean Architecture y SOLID. El sistema permite la autenticación, gestión de roles y perfiles, y consulta de información detallada de los trabajadores de SIDOR.

## Arquitectura y Estructura de Capas

El proyecto utiliza una estructura de capas estricta. Todo nuevo componente debe respetar esta jerarquía para garantizar el desacoplamiento:

- Core: Contiene modelos de dominio, interfaces puras, configuraciones globales, guards e interceptores. Es el círculo interno con cero dependencias.

- Shared: Componentes presentacionales (UI). Regla: Solo @Input/@Output, prohibido inyectar servicios.

- Features: Módulos de negocio (Bounded Contexts).

- Domain: Entidades y modelos de negocio.

- Application: Casos de Uso (orquestación de lógica de negocio).

- Data: Repositorios, Mappers e implementación de servicios API.

- Presentation: Smart Components.

## Stack Tecnológico

Framework: Angular 18+ (Standalone Components, SSR con Hydration).

UI Library: PrimeNG 18+ (uso de @primeng/themes).

Testing: Jest 30+ y @testing-library/angular.

Estado: Signals para estado local; RxJS restringido a flujos asíncronos complejos.

Seguridad: Mitigación de XSS/CSRF bajo estándares OWASP.

## Configuración y Desarrollo

Requisitos previos
Node.js v20+

Angular CLI v18

Instalación
Instalar dependencias:
npm install

Configurar variables de entorno:
cp .env.example .env


npm start	 Inicia el servidor de desarrollo.
npm run build	Genera el artefacto de producción.
npm test	Ejecuta la suite de pruebas mediante Jest.
npm run e2e 	Ejecuta la suite de pruebas de integracion mediante Playwright.

## Estrategia de Testing (DoD 80%+)
Este proyecto utiliza una estrategia de Testing Aislado.

Sin TestBed: Utilizamos inyección manual vía inject() interceptado para maximizar el rendimiento.

Cobertura 100%: Enfocada exclusivamente en lógica de negocio, servicios y casos de uso.

Test Data Factories: Prohibido el uso de hardcoded data. Cada test es autónomo gracias a nuestras factorías en src/testing/factories/.

Reactividad Real: Usamos signal() real en los mocks para validar comportamientos reactivos.

