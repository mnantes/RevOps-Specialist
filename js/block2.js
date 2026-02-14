window.BLOCKS = window.BLOCKS || {};

window.BLOCKS[2] = {
  title: "BLOQUE 2",
  subtitle: "Pregunta 4 — Interpretación sencilla",
  enunciado:
`Con el Excel de llamadas (Encuentras el Excel adjunto)
¿Qué indicadores básicos sacarías?
¿Qué tendencias te gustaría detectar?
¿Qué tipo de gráficas usarías para verlo claro?
¿Qué conclusiones iniciales se te ocurren?`,

  summary:
`En este Excel, lo primero es medir acceso real al lead y dónde se consume el esfuerzo (sin depender de “Pitch” y “Meeting”, porque hay señales de que esas columnas pueden estar definidas o registradas de forma inconsistente).
Después, uso ratios claros para ver eficiencia por SDR y cierro con conclusiones accionables: optimización del input, comparación de prácticas y mejora del registro del tramo intermedio del funnel.`,

  full:
`BLOQUE 2 — SDRs: llamadas, resultados y lo que cuentan los datos
Pregunta 4 — Interpretación sencilla

Nota inicial sobre “Pitch” y “Meeting” (por qué creo que podrían estar intercambiados)
Antes de sacar conclusiones, hay un detalle que obliga a ser cuidadosos: en varios SDRs, el valor de Meeting es mayor que Pitch (por ejemplo, A: Pitch 6 y Meeting 20; B: Pitch 5 y Meeting 31; E: Pitch 12 y Meeting 29). Si “Pitch” fuese un paso anterior a “Meeting” en un funnel clásico, esta relación no encajaría.
Por eso, para no construir un análisis sobre una suposición equivocada, planteo dos lecturas posibles:
Idea A (datos tal cual están): “Pitch” es una actividad registrada de forma limitada (solo cuando hay pitch formal), y “Meeting” incluye reuniones agendadas por distintos motivos. En ese caso, Meeting puede superar Pitch sin ser un “error”, pero Pitch no sirve como etapa del funnel.
Idea B (posible intercambio): “Pitch” y “Meeting” podrían estar intercambiados en el Excel. En ese caso, el funnel quedaría más secuencial (pitch alto, meeting más bajo), y sí podríamos leer la conversión Pitch → Meeting.
A partir de aquí, donde la interpretación dependa de esas columnas, explico A y B. Donde no dependa, analizo normal.

¿Qué indicadores básicos sacaría?

1) Acceso real al lead: Contacted ÷ Calls
(este indicador no depende de Pitch/Meeting)

Qué quiero entender y por qué importa
Antes de hablar de “calidad de pitch” o de “cierres”, necesito saber si el equipo está logrando algo básico: hablar con personas. Si el acceso es bajo, el problema puede estar en la base de datos, el timing o la estrategia de contacto, y eso afecta a todo lo demás.

Qué muestran los números de este Excel
B: 69 / 475 = 14,5%

A: 35 / 501 = 7,0%

H: 17 / 189 = 9,0%

E: 31 / 743 = 4,2%

D: 18 / 417 = 4,3%

Cómo lo interpreto
Para conseguir una conversación, B necesita ~7 llamadas; E y D necesitan ~23–24. Esta diferencia es demasiado grande como para atribuirla solo a “esfuerzo”. Normalmente apunta a input distinto (listas, segmentos, horarios, priorización, calidad de teléfonos).

2) Dónde se va la mayor parte del esfuerzo: Unable to Reach ÷ Calls
(no depende de Pitch/Meeting)

Qué quiero entender y por qué importa
Si gran parte del volumen se pierde antes de hablar, el equipo puede estar trabajando duro, pero el sistema está drenando productividad. Aquí suelo buscar oportunidades de optimización “baratas”: limpieza de datos, horarios, cadencia, y mezcla con otros canales.

Qué muestran los números
A: 298 / 501 ≈ 59,5%

E: 439 / 743 ≈ 59,1%

B: 335 / 475 ≈ 70,5%

I: 75 / 184 ≈ 40,8% (mucho mejor que el resto)

Cómo lo interpreto
En varios SDRs, entre 6 y 7 de cada 10 llamadas no llegan a conversación. Eso por sí solo explica por qué la performance “no se ve” hasta final de mes: hay muchísimo trabajo que no progresa. También me indica que hay al menos un caso (I) con unable más bajo, y eso es una pista para comparar prácticas.

3) Barrera de acceso: Gatekeeper ÷ Calls
(no depende de Pitch/Meeting)

Qué quiero entender y por qué importa
Aquí intento separar “no contestan” de “me contestan pero no llego al decisor”. Si gatekeeper es alto, el problema suele estar en el approach (mensaje inicial, pedir transferencia, identificar decisor, horarios).

Qué muestran los números
Ejemplos:
F: 293 / 674 ≈ 43,5% (muy alto)

A: 142 / 501 ≈ 28,3%

E: 232 / 743 ≈ 31,2%

B: 35 / 475 ≈ 7,4% (muy bajo)

Cómo lo interpreto
F está “chocando” con gatekeeper casi la mitad del tiempo. B, en cambio, casi no pasa por gatekeeper. Eso normalmente refleja diferencias de segmento, tipo de contacto, o táctica de acceso.

4) Eficiencia al convertir conversación en avance: Pitch ÷ Contacted
(aquí SÍ aplica A/B)

Qué quiero entender y por qué importa
Una vez que el SDR habla con alguien, quiero medir si esa conversación se convierte en avance real (presentación, interés, paso siguiente). Este ratio separa acceso de ejecución.

Idea A (Pitch tal cual está)
D: 13 / 18 = 72%

C: 7 / 17 = 41%

E: 12 / 31 = 39%

B: 5 / 69 = 7%

Lectura A
Aquí aparece algo muy claro: B es el mejor consiguiendo contacto, pero el peor convirtiendo ese contacto en “pitch” (según lo registrado). Eso puede significar que “Pitch” se registra solo en casos muy específicos, o que B está contactando perfiles menos cualificados, o que hay diferencias grandes en cómo cada SDR marca la actividad.

Idea B (si Pitch y Meeting estuvieran intercambiados)
Entonces el “Pitch” real sería la columna Meeting, y quedaría:
A: 20 / 35 = 57%

B: 31 / 69 = 45%

D: 22 / 18 = 122% (ya no es interpretable como ratio secuencial)

Lectura B
Si al intercambiar salen ratios imposibles (como D > 100%), eso me indica que el intercambio no arregla el modelo completo. Puede que el problema no sea “swap perfecto”, sino definición: Meeting puede incluir cosas que no dependen de Contacted del mismo periodo, o registros duplicados/reagendados.

5) Impacto final: Meetings ÷ Calls
(aquí también aplico A/B, pero solo para explicar lectura)

Qué quiero entender y por qué importa
Esta es la métrica final de productividad: cuántas llamadas generan reuniones. Es lo más cercano a “output” en este Excel.

Idea A (Meeting tal cual está)
B: 31 / 475 = 6,5%

D: 22 / 417 = 5,3%

A: 20 / 501 = 4,0%

E: 29 / 743 = 3,9%

G: 2 / 270 = 0,7%

H: 1 / 189 = 0,5%

Lectura A
La diferencia entre B/D y G/H no es marginal, es estructural. Aquí sí hay un mensaje claro: hay SDRs convirtiendo 5–6,5 reuniones por cada 100 llamadas y otros por debajo de 1. Eso requiere investigación de proceso y de input (listas/segmentación), no solo más volumen.

Idea B (si Meeting y Pitch estuvieran intercambiados)
Entonces “Meetings reales” serían los valores de Pitch, y quedaría:
A: 6 / 501 = 1,2%

B: 5 / 475 = 1,1%

D: 13 / 417 = 3,1%

E: 12 / 743 = 1,6%

Lectura B
Bajo este escenario, D seguiría destacando más que el resto. Pero el patrón general cambiaría bastante. Y como el intercambio no resuelve la coherencia con Contacted en todos los casos, yo no cerraría el diagnóstico con “están intercambiados”, sino con: las definiciones no están alineadas y eso afecta la lectura del funnel intermedio.

¿Qué tendencias me gustaría detectar?
Aquí separo tendencias que no dependen del tema Pitch/Meeting, y las que sí dependen.

Tendencias que no dependen de Pitch/Meeting
1) La mayor fuga ocurre antes del contacto real.
Lo digo porque Unable to Reach está alrededor de 59–70% en A, E y B. Eso significa que la mayor parte del esfuerzo se consume sin conversación.

2) Hay variación enorme en acceso al lead.
B contacta 14,5% y E/D ~4,2–4,3%. Esa diferencia sugiere segmentación/listas/timing diferentes o prácticas distintas que se pueden comparar.

3) Gatekeeper parece un bloqueo serio para algunos SDRs.
F tiene ~43,5% de gatekeeper sobre llamadas. Es un patrón que puede requerir ajuste de approach.

Tendencia donde sí importa aclarar Pitch/Meeting
4) El tramo intermedio del funnel no está bien instrumentado.
Porque, tal cual está, Meeting supera Pitch en varios casos, y al “intercambiar” tampoco queda perfectamente coherente para todos. Conclusión RevOps: aquí falta definición operativa y consistencia de registro.

¿Qué tipo de gráficas usarías para verlo claro?
Para analizar este Excel estructuré las visualizaciones siguiendo el mismo orden lógico del proceso: primero esfuerzo, luego acceso real y finalmente impacto. Cada gráfica responde a una pregunta concreta.

Gráfico 1 — Calls vs Contacted por SDR
Este gráfico compara el número total de llamadas con el número de contactos reales.
Lo utilizo para entender la relación entre actividad y acceso al lead. No me interesa solo quién llama más, sino quién consigue hablar con personas.
Aquí se ve claramente que SDRs con volúmenes similares obtienen resultados muy distintos en contacto. Por ejemplo, B consigue 69 contactos con 475 llamadas, mientras que E solo consigue 31 contactos con 743 llamadas. Esto indica que el problema no es únicamente esfuerzo, sino probablemente calidad del listado, timing de llamadas o priorización de leads.
Este gráfico sirve como primera señal de dónde el sistema empieza a perder eficiencia.

Gráfico 2 — Distribución del esfuerzo: Unable to Reach / Gatekeeper / Contacted
Este gráfico apilado muestra cómo se reparte el trabajo de cada SDR entre llamadas sin respuesta, llamadas bloqueadas por gatekeeper y contactos reales.
Lo utilizo para localizar exactamente dónde se está consumiendo la mayor parte del esfuerzo.
En varios SDRs se observa que una proporción muy alta de llamadas termina en “Unable to Reach”, lo que confirma que gran parte de la energía del equipo se pierde antes de llegar siquiera a una conversación. En otros casos, como F, el peso del gatekeeper es especialmente alto, lo que sugiere dificultades para acceder al decisor.
Esta visualización permite diferenciar problemas de disponibilidad del lead frente a problemas de acceso al decisor y priorizar acciones específicas para cada caso.

Gráfico 3 — Contact Rate (%) por SDR
(Contacted ÷ Calls)
Este gráfico muestra el porcentaje de llamadas que se convierten en conversaciones reales.
Lo utilizo para medir eficiencia de acceso, independientemente del volumen. Es una forma directa de responder a la pregunta: quién consigue hablar con personas y quién necesita muchas más llamadas para lograrlo.
Aquí se observa, por ejemplo, que B tiene una tasa de contacto significativamente más alta que E o D. Esta diferencia apunta a posibles buenas prácticas que podrían replicarse (segmentación, timing, enfoque) y también a oportunidades claras de mejora en los perfiles con menor Contact Rate.
Este gráfico resume en un solo número la calidad del input y del approach de cada SDR.

Gráfico 4 — Meeting Rate (%) por SDR
(Meetings ÷ Calls)
Este gráfico muestra el impacto final del trabajo del SDR: cuántas llamadas terminan convirtiéndose en reuniones.
Lo utilizo como indicador de productividad real del funnel, sin depender de métricas intermedias poco claras como “Pitch”.
Aquí se ve una brecha importante entre SDRs: B y D convierten alrededor del 5–6% de sus llamadas en meetings, mientras que G y H están por debajo del 1%. Esta diferencia no es marginal; refleja variaciones estructurales en eficiencia y/o calidad del input.
Este gráfico permite identificar rápidamente quién está generando pipeline y quién necesita apoyo, revisión de proceso o cambios en el tipo de leads asignados.

¿Qué conclusiones iniciales se te ocurren?
Conclusión 1: el cuello de botella más grande está en conseguir conversación.
Con Unable to Reach cerca de 60–70% en varios SDRs, hay un potencial enorme de mejora sin aumentar volumen, solo optimizando input y timing.

Conclusión 2: acceso y resultado final varían muchísimo entre SDRs.
B convierte 6,5% de llamadas a meetings (Idea A), mientras H está en 0,5%. Eso sugiere que hay prácticas replicables y también posibles problemas de segmentación o ejecución en los perfiles de menor conversión.

Conclusión 3: Gatekeeper parece un problema estructural para algunos (especialmente F).
Si casi la mitad de las llamadas se quedan ahí, el equipo puede beneficiarse de ajustes en guion, horarios o estrategia de acceso al decisor.

Conclusión 4: Pitch/Meeting no se pueden usar como funnel secuencial sin validar definiciones.
No afirmo “están intercambiados” como hecho. Digo lo correcto: la relación entre esas columnas sugiere falta de definición/consistencia, y eso afecta reporting y lectura del funnel intermedio. Por eso, para tomar decisiones hoy, confiaría más en Calls→Contacted y Calls→(Meetings) y validaría la definición exacta de esas dos columnas.`,

  charts: [
    { src: "./assets/grafico_1_calls_vs_contacted.png", label: "Gráfico 1 — Calls vs Contacted por SDR" },
    { src: "./assets/grafico_2_distribucion.png", label: "Gráfico 2 — Distribución del esfuerzo (Unable to Reach / Gatekeeper / Contacted)" },
    { src: "./assets/grafico_3_contact_rate.png", label: "Gráfico 3 — Contact Rate (%) por SDR" },
    { src: "./assets/grafico_4_meeting_rate.png", label: "Gráfico 4 — Meeting Rate (%) por SDR" }
  ]
};
