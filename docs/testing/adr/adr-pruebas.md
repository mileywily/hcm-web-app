ADR-XXX: [Título corto y descriptivo]
Estado
Estado: [Propuesto | Aceptado | Supersedido | Rechazado]

Fecha: 2026-05-25

Autores: [Tu Nombre o Equipo]

Contexto y Problema
¿Cuál es el problema que estamos resolviendo?
Describe brevemente la situación técnica actual y las limitaciones o puntos de dolor que motivan esta decisión. Sé objetivo y cíñete a los hechos técnicos.

Decisión
¿Qué hemos decidido hacer?
Describe la solución elegida de forma clara y concisa. Utiliza verbos imperativos (ej: "Se utilizará...", "Se prohibirá...").

Consecuencias
¿Qué impacto tiene esta decisión en el proyecto?

Ventajas (Pros)
[Ventaja 1]

[Ventaja 2]

Desventajas (Contras)
[Desventaja 1: ¿Qué sacrificamos? ¿A qué renunciamos?]

Riesgos
[¿Existe algún riesgo de seguridad, performance o escalabilidad?]

Alternativas consideradas
¿Qué otras opciones se evaluaron y por qué fueron descartadas?

[Opción A]: Descartada porque [razón técnica].

[Opción B]: Descartada porque [razón técnica].

Estado de implementación
[ ] Pendiente

[ ] En progreso

[ ] Implementado en [módulo/servicio]

¿Cómo usar esta plantilla eficazmente?
Regla de Oro: Si una decisión cambia la forma en que el equipo programa (como lo que hicimos con el testing), el ADR es obligatorio.

No busques la perfección: Un ADR es un documento vivo. Si en 3 meses descubrimos que una decisión fue errónea, no borramos el ADR; creamos uno nuevo que Supersede al anterior, explicando qué aprendimos.

Valor Histórico: Esto es lo que permite que en 2027, alguien que se una al equipo entienda por qué elegimos no usar TestBed y por qué obligamos el uso de inject().

¿Quieres que redactemos el ADR-001 de tu actual arquitectura de testing usando esta estructura para que sirva como el primer ejemplo oficial en tu repositorio?
