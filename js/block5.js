window.BLOCKS = window.BLOCKS || {};

window.BLOCKS[5] = {
  title: "BLOQUE 5 — Crisis: se envían 600 correos por error",
  subtitle: "Gestión de incidente operativo",
  enunciado:
`Un workflow se dispara mal y envía cientos de emails que no tocaban.
Cuéntanos:
Qué harías en los primeros 10 minutos.
Cómo investigarías la causa sin entrar en pánico.
Qué comunicarías y a quién.
Qué harías si técnicamente no sabes resolverlo.
Qué pondrías en marcha para evitar que vuelva a pasar.

Aquí buscamos ver temple, claridad y responsabilidad.`,

  summary:
`Ante un envío masivo por error, priorizo contención inmediata, comunicación clara y análisis estructurado.
Primero detengo el impacto y aviso a equipos clave (Marketing, CS, Revenue).
Después investigo la causa sin improvisar cambios.
Si el problema supera mi capacidad técnica, activo a los perfiles con control real del sistema manteniendo yo la coordinación.
Finalmente refuerzo gobernanza, pruebas y control de automatizaciones para reducir el riesgo futuro.`,

  full:
`BLOQUE 5 — Crisis: se envían 600 correos por error
Un workflow se dispara mal y envía cientos de emails que no tocaban.
Cuéntanos:
Qué harías en los primeros 10 minutos.
Cómo investigarías la causa sin entrar en pánico.
Qué comunicarías y a quién.
Qué harías si técnicamente no sabes resolverlo.
Qué pondrías en marcha para evitar que vuelva a pasar.

Aquí buscamos ver temple, claridad y responsabilidad.

Respuesta
Cuando se envían 600 correos por error, el problema no es solo técnico. Es reputacional y operativo. La reacción debe ser inmediata, estructurada y proporcional al impacto.

1. Qué haría en los primeros 10 minutos
Primero detengo el flujo de raíz. Pauso el workflow, verifico que no existan envíos pendientes y confirmo que ninguna automatización dependiente pueda seguir disparándose.
Segundo, mido el alcance real. Identifico exactamente qué segmento fue impactado, cuántos contactos lo recibieron y qué tipo de audiencia es. No es lo mismo afectar leads fríos que clientes activos o cuentas enterprise.
Tercero, tomo una acción activa con los impactados. Si el contenido del correo puede generar confusión, urgencia innecesaria o mala interpretación, preparo un mensaje correctivo breve y claro. Este mensaje no debe justificar en exceso ni dramatizar, sino aclarar y asumir responsabilidad. El objetivo es controlar la narrativa antes de que la audiencia construya su propia interpretación.
Si el correo enviado puede generar respuestas masivas, también incluyo una línea que reduzca fricción, por ejemplo aclarando que no es necesaria ninguna acción adicional.
En esos primeros minutos, el foco es contener impacto, reducir incertidumbre y recuperar control.

2. Cómo investigaría la causa sin entrar en pánico
Una vez contenido el problema, paso a análisis estructurado.
Reviso el workflow completo: triggers, filtros, listas dinámicas, cambios recientes y propiedades que puedan haberse actualizado en masa.
Me pregunto:
Hubo un cambio reciente en la segmentación.
Alguna integración modificó estados de contactos.
Se alteró una propiedad que actúa como disparador.
Se duplicó una automatización similar.
También reviso el historial de cambios del CRM para entender quién modificó qué y cuándo. No para buscar culpables, sino para identificar el punto exacto donde la lógica dejó de comportarse como estaba diseñada.
Investigar sin pánico significa separar hechos de suposiciones y no introducir cambios adicionales hasta entender la causa real.

3. Qué comunicaría y a quién
La comunicación es paralela a la investigación.
Primero informo internamente a Marketing y a Revenue Leadership. Explico qué ocurrió, qué volumen fue afectado y que el envío está detenido.
Segundo, informo inmediatamente a Customer Success. Aunque el error no sea grave, puede generar respuestas masivas, llamadas o tickets. CS necesita contexto antes de recibir impacto. Les proporciono:
Qué correo fue enviado.
Qué segmento lo recibió.
Cuál es el mensaje correcto en caso de que un cliente pregunte.
De esta forma evitamos respuestas contradictorias y reducimos presión operativa.
Si el impacto afecta clientes estratégicos, también informo al equipo comercial correspondiente para que estén preparados ante posibles reacciones.
La comunicación debe ser clara, breve y orientada a solución, no defensiva.

4. Qué haría si técnicamente no sé resolverlo
Como responsable de RevOps y owner de los workflows, asumo el liderazgo del incidente incluso cuando el origen técnico supera mi conocimiento inmediato.
Si no puedo resolverlo solo, activo directamente a las personas que tienen control real sobre el sistema afectado.
Primero contacto con el administrador principal del CRM, porque tiene visibilidad completa sobre automatizaciones, permisos y cambios recientes.
Si el problema viene de una integración o sincronización externa, involucro al responsable de esa integración, ya que es quien puede validar rápidamente si hubo un fallo de conexión, mapeo incorrecto de campos o actualización masiva de datos.
Si el error está dentro de la propia herramienta (por ejemplo comportamiento inesperado del workflow), abro un ticket prioritario con el soporte del proveedor aportando logs, capturas y contexto del impacto, para acelerar diagnóstico desde el lado del producto.
Durante todo este proceso sigo siendo el punto único de coordinación: recojo información, alineo tiempos de respuesta y mantengo informados a los equipos afectados.
Escalar no es pasar el problema a otro. Es movilizar a las personas correctas mientras mantengo la responsabilidad de principio a fin.

5. Qué pondría en marcha para evitar que vuelva a pasar
Una vez resuelto el incidente, paso a prevención estructural.
Primero implemento reglas de gobernanza para workflows masivos. Ningún flujo que impacte a más de cierto volumen debería activarse sin revisión previa o doble validación.
Segundo, establezco entornos de prueba o segmentos de control. Antes de enviar a miles, se prueba en un grupo reducido interno o limitado.
Tercero, documento el incidente en un registro interno: qué ocurrió, cuál fue la causa raíz y qué cambio se implementó para prevenir repetición.
Cuarto, simplifico automatizaciones excesivamente complejas. La complejidad innecesaria es una de las principales causas de errores masivos.
Finalmente, reviso permisos y niveles de acceso. No todas las personas deberían poder modificar triggers críticos sin supervisión.
El objetivo no es eliminar el riesgo por completo, sino reducir su probabilidad y aumentar la capacidad de reacción.

Conclusión
Una crisis operativa no se define por el error inicial, sino por la calidad de la respuesta.
Detener el impacto, comunicar con claridad, proteger a los equipos afectados y reforzar el sistema demuestra madurez operativa.
En Revenue Operations, la responsabilidad no es evitar todo error. Es garantizar control, transparencia y mejora continua después de cada incidente.`
};
