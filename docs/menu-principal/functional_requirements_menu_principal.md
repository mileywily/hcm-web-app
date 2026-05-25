# Especificación Funcional: Módulo de Menú Principal (Dashboard / Layout)

## 1. Descripción General
El componente "Menú Principal" actúa como la estructura base o *Layout* principal del sistema tras un inicio de sesión exitoso. Su propósito es envolver la interfaz gráfica (barra de navegación superior, menú lateral/central y pie de página) y orquestar los permisos de acceso del usuario según sus perfiles, determinando qué funcionalidades de los distintos módulos (Citas, Triaje, Electivas, etc.) estarán habilitadas.

## 2. Interfaz de Usuario (UI)
El componente no tiene una vista compleja propia, sino que actúa como contenedor de tres subcomponentes principales:
- **Navbar (`<app-navbar>`):** Barra de navegación superior.
- **Menu Central/Lateral (`<app-menu>`):** Componente que contiene las opciones de navegación. Recibe parámetros fijos (`activarCitas="true"`, `activarTriaje="true"`, `activarElectivas="true"`) y emite un evento `enviar` cuando el usuario interactúa.
- **Footer (`<app-footer>`):** Pie de página del sistema.
- **Contenedor Principal:** Un `wrapper` que envuelve el contenido, con una sección de encabezado (breadcrumbs, actualmente ocultos) y la sección principal (`content`) donde se inyecta el menú.

## 3. Lógica de Permisos (Autorización)
Al inicializarse, el componente lee la sesión del usuario actual (Trabajador) y evalúa una lista exhaustiva de **11 perfiles de acceso** para definir banderas booleanas de permisos.

Los perfiles evaluados son:
1. **SISS:** `AdmSiss`, `AnalistaTaquilla`
2. **Citas:** `AdmCitas`, `AnalistaCitas`
3. **Triaje y Estudios:** `AdmTriaje`, `AnalistaEstudios`, `AnalistaImagen`, `AnalistaLab`
4. **Electivas y Quirófano:** `AdmElectivas`, `AnalistaQuirurgico`, `AnalistaOncologico`

**Mecanismo de validación:** 
El sistema obtiene los códigos estandarizados de cada perfil a través de un servicio de configuración y luego verifica si el usuario autenticado posee dichos perfiles asignados en su sesión (caché de roles).

## 4. Gestión de Estado y Eventos
- **Inicialización:** Se obtiene el usuario activo y la URL de assets global.
- **Interacción de Menú:** Cuando el componente `<app-menu>` emite el evento `enviar` con la selección del usuario, el Menú Principal captura este dato y lo delega al servicio global `MenuService` (asignando el "Tipo de Solicitud").

## 5. Dependencias de Servicios
El componente depende de las siguientes integraciones locales (Servicios):
1. **AuthService:** Para obtener los datos del usuario logueado en formato JSON.
2. **GlobalService:** Para obtener rutas estáticas (ej. `urlAssets`).
3. **PerfilesService:** Para obtener los códigos constantes que identifican a cada perfil dentro del sistema.
4. **UserRolesService:** Para buscar si el usuario posee asignado un código de perfil específico.
5. **MenuService:** Para almacenar en estado global la opción o "solicitud" seleccionada por el usuario en el menú.
