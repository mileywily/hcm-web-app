# Especificación Funcional: Módulo de Autenticación (Login)

## 1. Descripción General
El módulo de Autenticación es el punto de entrada principal al "Sistema Integral de Salud SIDOR". Su propósito es validar las credenciales del usuario contra el directorio activo (LDAP) y, tras una autenticación exitosa, cargar y persistir los permisos (roles y perfiles) y los datos del trabajador necesarios para la sesión, antes de permitir el acceso al menú principal.

## 2. Interfaz de Usuario
El formulario de inicio de sesión debe contener los siguientes elementos visuales:
- **Logo/Icono y Título:** Identificación visual del sistema ("Sistema Integral de Salud SIDOR").
- **Campo de Usuario:** Entrada de texto para el nombre de usuario (SIR).
- **Campo de Clave:** Entrada de contraseña (texto oculto).
- **Botón de Acceso:** Botón para enviar el formulario ("Acceder").
- **Área de Mensajes:** Sección para mostrar errores de validación o mensajes de rechazo de acceso.

## 3. Reglas de Validación (Frontend)
- **Campos Obligatorios:** Tanto el campo "Usuario" como el campo "Clave" son de carácter obligatorio. Si el usuario intenta acceder sin completar alguno de los campos, el sistema debe mostrar los mensajes de validación correspondientes ("Usuario requerido", "Clave requerida") y detener el proceso de envío.

## 4. Flujo Funcional (Casos de Uso)

### 4.1 Inicialización del Componente
Al cargar la pantalla de Login, el sistema debe realizar una limpieza de seguridad:
1. Cerrar cualquier sesión activa previa.
2. Eliminar los Roles almacenados en la caché local (`localStorage`).
3. Eliminar los Perfiles almacenados en la caché local (`localStorage`).
4. Inicializar el formulario vacío.

### 4.2 Flujo de Autenticación Principal (Happy Path)
1. El usuario ingresa sus credenciales válidas y presiona "Acceder".
2. El sistema envía las credenciales al servicio de validación LDAP.
3. El LDAP responde exitosamente.
4. El sistema consulta el Identificador Único del Usuario (`idUsuario`) basado en su nombre de usuario (SIR).
5. Con el `idUsuario` obtenido, el sistema consulta en paralelo o secuencialmente:
   - Los **Roles** asociados al usuario y los guarda en almacenamiento local.
   - Los **Perfiles** asociados al usuario y los guarda en almacenamiento local.
6. El sistema consulta la información básica del Trabajador usando su nombre de usuario (SIR).
7. El sistema consulta la información detallada (complementaria) del Trabajador y actualiza el registro con:
   - Centro de Costo
   - Siglado (SIR)
   - Descripción
   - Sistema Horario
8. El sistema registra la sesión del usuario a nivel global en la aplicación.
9. El sistema redirige al usuario a la pantalla principal (`menu-principal`).

### 4.3 Flujos Alternativos y Manejo de Errores
- **Error de Credenciales (LDAP):** Si el servicio LDAP rechaza las credenciales, el sistema debe capturar el mensaje de error retornado por la API y mostrarlo en la interfaz de usuario. El flujo se detiene.
- **Usuario Sin Acceso al Sistema:** Si el LDAP valida las credenciales correctamente, pero la consulta de `idUsuario` no retorna resultados (el usuario no está registrado en la base de datos de la aplicación), el sistema debe mostrar el mensaje de error: *"No tiene acceso al sistema"*. El flujo se detiene.

## 5. Dependencias de Servicios (API Integrations)
El proceso de inicio de sesión depende de las siguientes integraciones (Endpoints o Servicios API):
1. **LDAP Service:** Validar usuario y contraseña.
2. **User Roles Service:** 
   - Obtener `idUsuario` a partir del SIR.
   - Obtener listado de Roles por `idUsuario`.
   - Obtener listado de Perfiles por `idUsuario`.
3. **Employee (Trabajador) Service:**
   - Obtener la Cédula de Identidad u objeto base mediante el SIR.
   - Obtener la data completa y complementaria del empleado.

## 6. Persistencia de Datos de Sesión
Durante el flujo exitoso, el sistema debe persistir la siguiente información en el estado global o almacenamiento del navegador (`localStorage` o estado manejado en memoria, según la nueva arquitectura):
- Información del Trabajador autenticado.
- Roles de usuario.
- Perfiles de usuario.
