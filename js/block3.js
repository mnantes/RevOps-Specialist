window.BLOCKS = window.BLOCKS || {};

window.BLOCKS[3] = {
  title: "BLOQUE 3 — Ordenando datos de muchos clientes",
  subtitle: "Pregunta 5 — Estandarizar para poder comparar",
  enunciado:
`Tienes datos de 15 clientes, cada uno con estructura distinta.
Cuéntanos:
1. ¿Cómo los pondrías “a hablar el mismo idioma”?
2. Qué reglas aplicarías para que los KPIs sean comparables.
3. Cómo presentarías esa información para que una persona, sin esfuerzo, entienda las diferencias entre clientes.
Aquí buscamos estructura mental, no conocimientos técnicos avanzados.`,

  summary:
`Cuando recibo datos de muchos clientes con estructuras distintas, asumo que compararlos directamente sería engañoso.
Primero traduzco significados, no nombres de columnas. Luego fijo reglas comunes de cálculo y de tiempo para que el KPI sea comparable.
Por último, presento el resultado en un formato que permita entender diferencias sin esfuerzo: tabla resumen coherente, gráficos simples ordenados y contexto mínimo para evitar conclusiones falsas.`,

  full:
`BLOQUE 3 — Ordenando datos de muchos clientes
Pregunta 5 — Estandarizar para poder comparar
Tienes datos de 15 clientes, cada uno con estructura distinta.
Cuéntanos:
1. ¿Cómo los pondrías “a hablar el mismo idioma”?
2. Qué reglas aplicarías para que los KPIs sean comparables.
3. Cómo presentarías esa información para que una persona, sin esfuerzo, entienda las diferencias entre clientes.
Aquí buscamos estructura mental, no conocimientos técnicos avanzados.

Respuesta
Cuando tengo datos de varios clientes con estructuras diferentes, lo primero que asumo es que comparar directamente sería un error. Si cada cliente define sus métricas de forma distinta, el mismo número puede significar cosas completamente diferentes.
Por eso no empiezo construyendo gráficos. Empiezo definiendo significado.

1. Cómo pondría los datos a hablar el mismo idioma
El primer paso es identificar qué conceptos son realmente comunes entre los clientes. No los nombres de los campos, sino el significado detrás de ellos.
Por ejemplo, puede que un cliente tenga una columna llamada “Closed Won”, otro “Venta Realizada” y otro “Deal Confirmado”. No me importa el nombre. Lo que necesito entender es qué evento de negocio representa cada uno. Cuando identifico que todos significan ingreso confirmado, los mapeo a un concepto estándar común.
Hago lo mismo con fechas. Algunos clientes pueden usar fecha de creación, otros fecha de cierre, otros fecha de facturación. Si quiero comparar ingresos mensuales, necesito decidir cuál de esas fechas representa el momento económico relevante y aplicar esa misma lógica a todos.
También normalizo moneda, formatos de fecha y definición de estados. Si un cliente tiene cinco etapas de funnel y otro tiene ocho, no intento forzar igualdad artificial. Creo una correspondencia que agrupe esas etapas en un conjunto comparable, por ejemplo inicial, calificado, propuesta, cerrado.
La clave aquí no es borrar diferencias, sino traducirlas a una estructura común que mantenga coherencia.

2. Qué reglas aplicaría para que los KPIs sean comparables
Una vez definidos los conceptos estándar, establezco reglas claras de cálculo. Sin reglas, no hay comparación válida.
Primero defino exactamente qué entra en cada KPI. Si voy a medir conversión, necesito decidir desde qué punto del proceso se mide. Si un cliente mide conversión desde lead creado y otro desde lead calificado, los porcentajes no son comparables.
Segundo defino la ventana temporal. Todos los clientes deben medirse en el mismo periodo y con el mismo criterio de corte. No puedo comparar un trimestre con un mes ni ingresos reconocidos con ingresos facturados si no están alineados.
Tercero defino criterios de exclusión. Por ejemplo, si un cliente incluye oportunidades reactivadas y otro no, eso debe estandarizarse o al menos documentarse claramente.
También reviso valores atípicos y campos vacíos. Si un cliente tiene datos incompletos, prefiero mostrar esa limitación explícitamente antes que presentar un KPI que parezca preciso pero esté construido sobre información parcial.
El objetivo no es que los números sean idénticos, sino que estén construidos bajo las mismas reglas.

3. Cómo presentaría la información para que se entienda sin esfuerzo
La presentación debe reflejar la estructura que acabo de construir.
Empiezo con una tabla resumen donde todos los clientes aparecen con los mismos indicadores definidos bajo las mismas reglas. Esto permite una comparación directa y transparente.
Después utilizo gráficos simples, principalmente barras comparativas ordenadas de mayor a menor. El orden es importante porque permite detectar rápidamente diferencias sin necesidad de analizar cada número.
Si existen diferencias estructurales entre clientes, por ejemplo tamaño o modelo de negocio, los agrupo antes de compararlos. Comparar clientes pequeños con grandes sin segmentación puede generar conclusiones engañosas.
También añado contexto cuando sea necesario. Si un cliente tiene menor volumen pero mayor margen, esa diferencia debe ser visible. La claridad no viene de simplificar en exceso, sino de mostrar lo relevante sin ruido.
La meta es que una persona pueda entender en pocos minutos quién está por encima o por debajo en cada indicador y qué patrón general se repite.

Conclusión
Estandarizar datos no es un ejercicio técnico complejo. Es un proceso de definición, alineación y disciplina.
Primero se traducen significados.
Después se fijan reglas comunes.
Por último se presentan los datos de forma clara y comparable.
Solo así los KPIs permiten entender diferencias reales entre clientes en lugar de producir comparaciones engañosas.`
};
