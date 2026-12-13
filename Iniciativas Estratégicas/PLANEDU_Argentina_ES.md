> **REVISION_PROFUNDA:** completed 2026-04-28 per PLAYBOOK_REVISION_PROFUNDA.md
> **CANONICAL_ARCHITECTURE:** 27 thematic + PLANRUTA protocol — este PLAN sigue siendo **uno** de los 27, sin split.
> **REGISTRY:** ver `PLAN_REGISTRY.yml`
> **LAST_AUDIT:** 2026-04-26
>
> **REVISIÓN 2026-04-26 (aplicada 2026-04-28) — marco editorial:** este PLAN fue alineado con los 13 pasos del `PLAYBOOK_REVISION_PROFUNDA.md` y con los artefactos canónicos creados en la remediación de la auditoría 2026-04-26.
>
> **Tranche assignment:** tranche-1 (misión matrix: Verde).
>
> **Alcance entregable:** alfabetización + asistencia + apoyo docente + tutoría.
>
> **Presupuesto canónico:** 0.6B/año + 0.8B inv 24m (línea PLANEDU del `SOURCE_OF_FUNDS_LEDGER.md`). **Fuentes:** F01 solo por el monto anual que Economía reasigne a educación tras la certificación de Energía, y F10 por convenios provinciales efectivos. Cada giro se registra una vez. A los 90 días de habilitado el piloto con fondos confirmados se publican la medición de alfabetización y la asistencia diaria por escuela.
>
> **Instrumento legal:** LMV-05 (Programa alfabetización + asistencia).
>
> **Correcciones específicas aplicadas (Tarea 13.B):** Reforma curricular nacional → diferida. Universidad sin ingreso restringido → diferida. PAA sobre ArgenCloud → reformulada como dependiente de estadio A de PLANDIG en tranche-1; ArgenCloud diferido a estadio B condicional. Sub-mandato CyT → anexo de tranche-2, no diluye tranche-1. Tutoría con cooperativas estudiantiles + voluntariado universitario, no contratación masiva.
>
> **Principios aplicados (no negociables):** sin splits del PLAN; sin future returns en tranche-1; sin nuevas agencias autónomas en tranche-1; sin reformas constitucionales en tranche-1; sin capacidades del estadio B de PLANDIG en tranche-1; visión 2040 preservada como anexo.
>
> **Top-3 attack paths con mitigación, owner, fallback budget e indicador:** ver `READINESS_GATES_ADVERSARIAL.md` sección PLANEDU. Vinculante para promoción de tranche.
>
> **Kill/Scale gates:** ver `KILL_SCALE_GATES.md` sección PLANEDU. Tres gates con 5 criterios cada uno y condición de KILL automática.
>
> **PIA gate:** ver `PIA/PLANEDU.md` si existe; este PLAN no avanza a piloto sin PIA aprobado donde aplica.
>
> **Opinión legal:** ver `LEGAL_OPINIONS/PLANEDU.md` si existe.
>
> **MARCO TEMPORAL CANÓNICO (REVISIÓN 2026-04-28):** este PLAN es **tranche-1** con entrada operativa en 2026-Q2. Todas las referencias "Año X" en el cuerpo del documento (cronogramas, tablas de inversión, metas de cobertura, planes de escalamiento, financial gap, fases) se anchorean según esta tabla:
>
> | Texto original | Ventana absoluta | Tranche |
> |----------------|------------------|---------|
> | Año 0 | 2026 | tranche-1 inicial |
> | Año 1 | 2027 | tranche-1 |
> | Año 2 | 2028 | tranche-1 → tranche-2 |
> | Año 3 | 2029 | tranche-2 |
> | Año 4 | 2030 | tranche-2 |
> | Año 5 | 2031 | tranche-2 cierre |
> | Año 7 | 2033 | tranche-3 |
> | Año 10 | 2036 | tranche-3 maduración |
> | Año 15+ | 2041+ | Horizonte 2040 (Visión, no compromiso operativo) |
>
> **Reglas de tranche aplicadas:** "Tranche-1 = alfabetización + asistencia + tutoría; reforma curricular nacional diferida; ArgenCloud (PAA) reformulada como dependiente de estadio A o diferida; sub-mandato CyT a tranche-2"
>
> **Presupuesto canónico:** USD 600M/año de operación y USD 800M de inversión en 24 meses, con F01 y F10 condicionadas. Los ahorros futuros de PLANREP y de ciudades nuevas quedan fuera del primer tranche.
>
> **Instrumento legal:** LMV-05. Reformas constitucionales **diferidas a horizonte 2040** por defecto.

---

```
LA EDUCACIÓN QUE TENEMOS
NO ES LA EDUCACIÓN QUE MERECEMOS

Plan Nacional de Refundación Educativa para la Soberanía del Conocimiento Humano
PLANEDU

Maestros Creadores · Aprendizaje por Dominio · Currículo de la Experiencia Humana
Siete Capacidades · AI como Co-Tutor · Escuela Abierta · Bilingüismo Universal
Creación como Evaluación · Aprendizaje en el Mundo Real · Dignidad Docente
Gobernanza Educativa Distribuida · Exportación de Excelencia · Soberanía del Conocimiento

Preparado para la República Argentina
Ministerio de Educación · Ministerio de Capital Humano · Ministerio de Ciencia y Tecnología
CONICET · INTA · INTI · Consejo Federal de Educación · Universidades Nacionales
Ministerios Provinciales de Educación · Congreso de la Nación

Marzo 2026 | Versión 2.0
DOCUMENTO ESTRATÉGICO — PARA REVISIÓN AUTORIZADA
```

---

## PREÁMBULO — EL DERECHO A APRENDER LO QUE IMPORTA

Hay una pregunta que nadie le hace al sistema educativo argentino, y es la única que importa: **¿para qué educamos?**

No para qué les enseñamos matemáticas a los chicos — eso es una pregunta instrumental. No para qué los mandamos a la escuela — eso es una pregunta logística. No para qué les hacemos leer el Martín Fierro — eso es una pregunta cultural. La pregunta es más profunda, más incómoda, más urgente: ¿para qué existe el sistema educativo? ¿Cuál es su razón de ser? ¿Qué tipo de ser humano pretende producir? Y si no pretende producir ningún tipo en particular — si simplemente funciona por inercia, repitiendo fórmulas del siglo XIX porque nadie se animó a cuestionarlas — entonces no es un sistema educativo. Es una máquina de apagar fuegos — de tomar seres humanos que nacen encendidos y apagarlos sistemáticamente hasta que dejen de brillar.

Russell Ackoff — el pensador de sistemas que inspira todo el proyecto ¡BASTA! — distinguía entre *hacer las cosas bien* y *hacer las cosas correctas*. Un sistema puede ser impecablemente eficiente haciendo algo que no debería estar haciendo. Puede optimizar cada proceso, medir cada resultado, capacitar cada operador — y estar completamente equivocado en su propósito fundamental. El sistema educativo argentino no fracasa porque los maestros sean malos o los alumnos sean vagos o el presupuesto sea insuficiente. Fracasa porque está diseñado para un propósito que ya no existe: producir obreros obedientes para fábricas del siglo XX, ciudadanos dóciles para democracias de masas, y consumidores predecibles para economías de volumen. Ese mundo ya no existe. Pero la escuela sigue preparando gente para habitarlo.

Y el problema es todavía peor de lo que parece — porque el sistema educativo no solo prepara para un mundo que ya no existe: ni siquiera prepara para el mundo que *viene*. Un mundo donde la inteligencia artificial y la robótica van a transformar radicalmente lo que significa "trabajar", donde una porción creciente de la producción no va a necesitar manos humanas, y donde el desafío central ya no es "conseguir un empleo" sino "diseñar una vida con sentido". PLANEDU no puede repetir el error de diseñar la educación para los empleos de 2026 cuando los egresados de 2040 van a habitar un mundo fundamentalmente distinto. Por eso PLANEDU se diseña en tres horizontes temporales — y construye desde el día uno las capacidades para que cada argentino pueda navegar la transición más profunda de la historia humana.

El resultado es una tragedia silenciosa que se repite doce millones de veces por día: un chico entra a un aula, se sienta en un banco, mira un pizarrón, escucha a un adulto hablar sobre cosas que no le importan, repite lo que le dijeron que repita, aprueba un examen que no mide nada relevante, y pasa al año siguiente. Doce años así. Trece con el jardín. Diecisiete si llega a la universidad. Y al final de ese recorrido — si tiene suerte de completarlo, porque el 50% no termina la secundaria — sale al mundo sin saber quién es, qué quiere, qué puede hacer, ni cómo ayudar a otro ser humano. Sale con un título que no vale lo que debería, con conocimientos que no puede aplicar, con habilidades que nadie le enseñó, y con una sensación difusa de que algo estuvo profundamente mal durante toda su formación, pero no sabe qué.

Eso es lo que llamamos educación en la Argentina. Y eso es lo que PLANEDU viene a terminar.

Este documento no es una reforma educativa. Las reformas educativas las hacemos cada diez años, cambiamos el nombre de las materias, reorganizamos los ciclos, imprimimos nuevos manuales, y diez años después estamos exactamente igual o peor. PLANEDU es una **refundación**. Un diseño desde cero — el Diseño Idealizado de Ackoff aplicado a la educación — que parte de una pregunta simple y devastadora: si pudiéramos destruir todo el sistema educativo argentino esta noche y empezar de cero mañana, sabiendo todo lo que sabemos hoy sobre aprendizaje humano, neurociencia, inteligencia artificial, creatividad, bienestar, ecología, y las necesidades reales del siglo XXI — ¿qué construiríamos?

La respuesta de PLANEDU es concreta: construiríamos un sistema cuyo propósito no es producir trabajadores, ni ciudadanos, ni consumidores, sino **seres humanos capaces de crear las mejores experiencias humanas posibles — para sí mismos, para los que los rodean, y para el mundo**. Seres humanos que sepan pensar con rigor, crear con belleza, comunicar con claridad, cuidar con empatía, construir con sus manos, colaborar con inteligencia, y conocer con profundidad. No especialistas estrechos. No generalistas superficiales. Personas completas, potentes, creativas, compasivas — personas que hagan del mundo un lugar mejor por el solo hecho de habitarlo.

El **proyecto ¡BASTA!** reúne 27 planes temáticos y el protocolo PLANRUTA. Este recorrido por las primeras dieciséis propuestas incluye PLAN24CN (ciudades nuevas), PLANREP (reconversión del empleo público), PLANISV (infraestructura biológica del suelo), PLANEDU (refundación educativa), PLANJUS (justicia popular), PLANSUS (soberanía sobre sustancias), PLANEB (empresas al costo real), PLANSAL (salud integral y vitalidad), PLANAGUA (soberanía hídrica), PLANDIG (soberanía digital), PLANGEO (posicionamiento geopolítico), PLANMON (soberanía monetaria), PLANEN (soberanía energética), PLANSEG (seguridad ciudadana), PLANVIV (vivienda digna) y PLANCUL (cultura viva). Un solo diagnóstico: la Argentina tiene todos los recursos — naturales, humanos, culturales, geográficos — para ser un país extraordinario, y un sistema diseñado para impedirlo. ¡BASTA!.

PLANEDU determina si los demás planes sobreviven al paso del tiempo. Podés construir 24 ciudades perfectas, pero si la gente que las habita no tiene la formación para cuidarlas, gobernarlas y hacerlas evolucionar, se deterioran en una generación. Podés reconvertir un millón de empleados públicos, pero si el sistema educativo sigue produciendo gente sin habilidades, sin iniciativa y sin capacidad de crear valor, en diez años tenés otro millón pidiendo puesto en el Estado. Podés regenerar cada hectárea de suelo argentino, pero si los hijos de los productores no entienden la biología del suelo porque nadie se la enseñó, vuelven al glifosato en cuanto cambian de generación.

La educación no es una política pública más. Es **el sistema operativo** de todas las demás. Si funciona mal, todo lo demás falla eventualmente. Si funciona bien, todo lo demás se vuelve posible.

Hay una filosofía que atraviesa los 27 planes temáticos del proyecto ¡BASTA!. La llamamos *El Instante del Hombre Gris*. La premisa es simple: vivimos en una sociedad que apaga a las personas — que les roba la capacidad de crear, de sentir su potencia, de transformar el mundo con sus manos y su inteligencia. Personas dormidas, en piloto automático, reducidas a engranajes de un sistema que no las necesita despiertas. El sistema educativo argentino es la máquina principal de ese apagón. No por maldad — por diseño. Un sistema que premia la repetición sobre la creación, la obediencia sobre la curiosidad, la memorización sobre la comprensión, y el título sobre la capacidad — es un sistema diseñado para mantener a la gente dormida. Gente que cumple pero no crea. Que obedece pero no pregunta. Que trabaja pero no vive.

El Hombre Gris es lo contrario de esa persona dormida. El Hombre Gris es el que **despierta**. Gris como la **plata** que se pule hasta brillar — porque Argentina es argentum, y argentum es plata. Gris como la piedra que contiene el diamante. Gris como el amanecer antes de que el sol estalle. El Hombre Gris es el que decide despolarizarse — salir de los extremos, encontrar su centro, encender su espíritu, pulir su carácter. No es un estado de carencia — es un estado de transformación. Es la persona que dice: *basta de vivir apagado*.

El instante del Hombre Gris es el momento en que una persona decide encenderse. Decide crear en vez de repetir. Decide aprender lo que importa en vez de memorizar lo que le dijeron. Decide que su vida no va a ser una fotocopia de la vida que el sistema le programó. En ese instante, deja de ser una persona apagada y se convierte en Hombre Gris — alguien que está puliéndose, que está despertando, que está encendiendo su fuego interior. PLANEDU existe para que ese instante le llegue a cada argentino a los seis años — no a los cuarenta, cuando ya perdió dos décadas.

Este documento incorpora las revisiones derivadas de una evaluación externa que identificó debilidades presupuestarias, omisiones institucionales, riesgos sindicales, vacíos legales, inconsistencias en la ruta fiscal, y ausencias en educación rural, indígena, especial, técnica y de primera infancia. Cada una de esas vulnerabilidades fue abordada con mecanismos concretos que se detallan en las secciones correspondientes. Un plan que no se somete a la crítica no es valiente — es irresponsable. Un plan que absorbe la crítica y se fortalece con ella es un plan que merece ejecutarse.

> *"La educación no es llenar un balde. Es encender un fuego."*
> — W.B. Yeats (atribuido)

Todo lo que PLANEDU propone es la *primera mejor alternativa* basada en la mejor evidencia disponible en 2026. No es un plan perfecto — es un plan honesto. Está diseñado para escuchar, aprender y adaptarse. Los mecanismos de adaptación son concretos: los Paneles Ciudadanos deliberan, la ANCE evalúa, el Tablero publica, y el sistema se ajusta. Un plan que no cambia no es un plan sabio — es un plan arrogante. Y la Argentina ya tuvo demasiados planes arrogantes que prefirieron quebrarse antes que doblarse. PLANEDU elige la humildad epistémica: la convicción férrea en el propósito, combinada con la flexibilidad radical en los métodos.

**Tesis Central:** El sistema educativo argentino no necesita una reforma más. Necesita una refundación basada en un propósito nuevo: formar seres humanos capaces de crear experiencias humanas extraordinarias — para sí mismos, para su comunidad y para el mundo. PLANEDU propone un sistema construido sobre **Siete Capacidades** (Crear, Cuidar, Pensar, Comunicar, Construir, Colaborar, Conocer) que reemplazan el currículo enciclopédico obsoleto; **Maestros Creadores** (los docentes mejor pagados y más prestigiosos de América Latina, seleccionados del tercio superior de cada cohorte, formados como mentores y artistas del aprendizaje); **Aprendizaje por Dominio** (avance por demostración de competencia, no por calendario); **AI como Co-Tutor** (cada estudiante con un asistente de inteligencia artificial personalizado que libera al docente de la transmisión de información y lo convierte en mentor); **Creación como Evaluación** (el portfolio de creaciones reemplaza al boletín de notas); **Escuela Abierta** (la escuela funciona 14 horas por día, 350 días al año, y sirve a toda la comunidad); **Bilingüismo Universal** (cada argentino habla español e inglés con fluidez a los 16 años); y una **Red de 500 Escuelas del Futuro** como laboratorios vivientes. El marco institucional se sostiene en la **ANCE** (Agencia Nacional de Calidad Educativa) — autarquía propuesta para una etapa posterior, con protección dentro del escalón educativo de PLANPACTO — y en una **Ley de Refundación Educativa** que reforma la Ley 26.206 sin destruirla. La estrategia sindical integra a CTERA, UDA, AMET y SADOP como co-arquitectos a través del **Pacto de la Dignidad**, que garantiza un piso salarial indexado de 1.5× el salario mediano profesional y elimina la disputa salarial como fuente de conflicto. La expansión se modela por etapas, de USD 2.050M a USD 10.280M anuales adicionales. Cada etapa depende del presupuesto aprobado. Los ahorros de PLANREP solo entran si se verifica un excedente sostenido y se autoriza el giro. El objetivo a 15 años es que la Argentina sea reconocida internacionalmente como el país con la mejor educación pública del hemisferio — y como exportadora neta de conocimiento, metodología y talento educativo al mundo.

---

## SECCIÓN 1: LA CRISIS EDUCATIVA — EL FRACASO QUE HIPOTECA EL FUTURO

> *"Un país que no educa a su gente se condena a repetir sus errores para siempre. Un país que educa mal a su gente se condena a algo peor: a creer que está avanzando mientras retrocede."*

### 1.1 La Argentina Que No Aprende

La Argentina fue, durante la primera mitad del siglo XX, una potencia educativa. La Ley 1420 de 1884 — educación primaria obligatoria, gratuita y laica — fue una de las legislaciones educativas más avanzadas del mundo en su época. Sarmiento, con todos sus defectos y contradicciones, entendió algo que muchos países recién descubrirían décadas después: que sin educación universal no hay nación posible. Y funcionó. Para 1950, la Argentina tenía la tasa de alfabetización más alta de América Latina, universidades públicas de nivel internacional, y una clase media letrada y cosmopolita que era la envidia del continente.

Eso fue hace setenta y cinco años.

Hoy, la Argentina ocupa el **puesto 63 de 81 países** en las pruebas PISA 2022 de lectura, matemáticas y ciencias. El **46% de los estudiantes de 15 años no alcanza el nivel mínimo de comprensión lectora** (PISA 2022, Nivel 2). El **69% no alcanza el nivel mínimo de matemáticas**. Estos no son números de un país pobre sin recursos: son números de un país que gasta más del 5% de su PBI en educación — más que el promedio de la OCDE — y obtiene resultados de los peores del continente.

Pero la crisis es más profunda de lo que PISA revela. Estudios de Argentinos por la Educación (2024) muestran que entre estudiantes secundarios del quintil socioeconómico más bajo, las tasas de analfabetismo funcional se acercan al **70%**. Estos estudiantes no pueden leer un contrato de alquiler, una receta médica ni una boleta electoral con comprensión plena. Son ciudadanos de una democracia que no pueden entender por qué votan. Y la brecha se profundiza: mientras el quintil más alto alcanza niveles comparables a la OCDE, el quintil más bajo se hunde a niveles de países sin sistema educativo formal. La Argentina no tiene *una* crisis educativa — tiene dos: una de calidad general y una de **analfabetismo funcional masivo** que afecta a la mitad más pobre de la población. PLANEDU aborda ambas — pero la segunda es la emergencia. Sin lectura, no hay aprendizaje por dominio, no hay portfolio, no hay bilingüismo, no hay ciudadanía informada. Por eso *Leer para Encender* (Sección 4.5) es el Pilar Cero de todo el plan.

**TABLA 1: El Derrumbe Educativo Argentino — Radiografía del Fracaso**

| Indicador | Dato | Fuente | Contexto |
|---|---|---|---|
| Posición PISA lectura | 63 de 81 | PISA 2022, OCDE | Chile: 43. Uruguay: 48. Costa Rica: 53 |
| Alumnos sin nivel mínimo lectura | 46% | PISA 2022 | OCDE promedio: 23%. Chile: 32% |
| Alumnos sin nivel mínimo matemáticas | 69% | PISA 2022 | OCDE promedio: 31%. Chile: 52% |
| Tasa de graduación secundaria | ~53% | Observatorio Argentinos por la Educación, 2023 | 1 de cada 2 no termina |
| Graduación universitaria (sobre ingresantes) | ~25-30% | SPU, Ministerio de Educación | 70% ingresa y no se recibe |
| Días efectivos de clase por año | ~160-170 | Promedio nacional, incluye paros | Países top: 190-200+. Japón: 243 |
| Gasto en educación (% PBI) | ~5.3% | Ministerio de Economía, 2023 | Similar a Finlandia (~5.5%). Resultados: incomparables |
| Salario docente promedio | ~USD 450-600/mes | Paritaria nacional 2025, convertido al tipo de cambio libre | Inferior al salario promedio de la economía |
| Docentes con maestría o doctorado | <5% | Censo Nacional Docente | Finlandia: 100% (maestría obligatoria) |
| Brecha PISA urbano/rural | 50+ puntos | PISA 2022 | Equivalente a >1 año de escolaridad |
| Abandono en quintil más pobre | ~65% | INDEC, EPH 2023 | Quintil más rico: ~12%. La escuela reproduce desigualdad |

La caída no fue un accidente. Fue un proceso deliberado de vaciamiento — no vaciamiento presupuestario (el presupuesto creció), sino vaciamiento de **propósito, de exigencia, de estándares, y de rendición de cuentas**. Se bajaron los estándares para que pareciera que más gente aprendía. Se eliminaron los aplazos para que pareciera que menos gente fracasaba. Se pactó con los sindicatos una estabilidad laboral que protegió a los docentes como empleados pero los abandonó como profesionales. Se descentralizó la gestión sin descentralizar los recursos. Se prometieron reformas que nunca se implementaron. Y se produjo la peor de todas las ilusiones: la ilusión de que el sistema funciona porque los chicos van a la escuela, cuando en realidad van a la escuela pero no aprenden.

### 1.2 ¿Qué Mide y Qué No Mide el Sistema Actual?

El verdadero fracaso no está en los números de PISA. PISA mide competencias cognitivas básicas y la Argentina falla incluso en eso. Pero las capacidades que más importan para la vida real ni siquiera se evalúan:

**TABLA 2: Lo Que El Sistema No Enseña — Las Capacidades Ausentes**

| Capacidad | ¿Se enseña? | Consecuencia de no enseñarla |
|---|---|---|
| Pensamiento crítico | Marginalmente | Población vulnerable a manipulación, fake news, demagogia |
| Creatividad y capacidad de crear | Casi nula | País que consume pero no crea. Dependencia cultural y tecnológica |
| Inteligencia emocional | Inexistente | Crisis de salud mental juvenil: suicidio adolescente en aumento |
| Habilidades financieras | Inexistente | Población que no entiende inflación, ahorro, ni inversión |
| Pensamiento sistémico | Inexistente | Política de corto plazo perpetua |
| Comunicación oral y escrita | Marginal | Profesionales que no pueden presentar una idea |
| Resolución de conflictos | Inexistente | Sociedad polarizada, incapaz de dialogar |
| Trabajo en equipo real | Marginal | Cultura laboral individualista |
| Alfabetización digital | Parcial, desactualizada | Brecha digital que excluye a los pobres |
| Conciencia ecológica práctica | Marginal, teórica | Generaciones desconectadas de la naturaleza |
| Segundo idioma (inglés) | Deficiente | Exclusión del mercado laboral global |
| Habilidades manuales y oficios | Desvalorizadas, eliminadas | Incapacidad de reparar, construir, fabricar |

### 1.3 La Historia de Valentina

Valentina tiene 28 años. Vive en Quilmes. Terminó la secundaria con promedio 7.5 — una alumna "buena" según los parámetros del sistema. Entró a Comunicación Social en la UBA. Duró un año y medio. No porque fuera incapaz, sino porque descubrió que no le interesaba la comunicación social — le interesaba el diseño. ¿Por qué había elegido comunicación? Porque nadie en doce años de escolaridad la ayudó a descubrir qué le apasionaba, qué se le daba bien, qué la hacía sentir viva. La escuela le enseñó a aprobar. No le enseñó a conocerse.

Valentina dejó la facultad y empezó a trabajar en un local de ropa. A los 22 descubrió YouTube y empezó a aprender diseño gráfico sola, por la noche. Resulta que tenía un talento genuino. A los 24 consiguió sus primeros clientes freelance. A los 26 ya ganaba más diseñando que en el local. Hoy trabaja para clientes de tres países, se capacita constantemente con cursos online (en inglés, que también aprendió sola), y está pensando en abrir su propio estudio.

Todo lo que Valentina sabe hacer — todo lo que le da de comer, todo lo que la hace sentir orgullosa — lo aprendió **fuera** de la escuela. La escuela le robó doce años y le devolvió un papel.

Valentina no es una excepción. Es la regla. El sistema produce millones de Valentinas — personas que salen sin herramientas, sin dirección, sin autoconocimiento. Los que tienen familia con recursos encuentran el camino eventualmente. Los que no — se quedan en el camino. Y la escuela, que debería ser el gran igualador, termina siendo el gran reproductor de la desigualdad.

### 1.4 El Docente Atrapado

María Eugenia tiene 45 años y da clases de Lengua en tres escuelas del conurbano — el "docente taxi". Gana ~USD 500 entre las tres. Eligió ser docente porque le gustaba enseñar. Hoy está exhausta, frustrada, y crónicamente subvalorada. No tiene tiempo para preparar clases. No tiene formación actualizada. No tiene reconocimiento. No tiene herramientas.

**TABLA 3: La Crisis Docente Argentina**

| Indicador | Dato | Consecuencia |
|---|---|---|
| Salario docente inicial | ~USD 350/mes | Los mejores graduados NO eligen docencia |
| Docentes en 2+ escuelas | ~45-50% | "Docente taxi": sin tiempo para planificar ni crear |
| Abandono en primeros 5 años | ~25-30% | Los de más vocación se van |
| Inversión en formación continua/docente/año | ~USD 50-100 | Finlandia: USD 3.000+. Singapur: USD 5.000+ |
| Postulantes a carreras docentes | En caída sostenida | Crisis de reposición generacional |
| % de ingresantes universitarios que eligen docencia | ~8% | En países top: 15-25% |
| Nivel socioeconómico de ingresantes a docencia | Quintiles más bajos | Los que más opciones tienen, NO eligen docencia |
| Ausentismo docente | ~15-20% de días | Combinación de enfermedad real, agotamiento, desmotivación |

El sistema trata a los docentes como piezas intercambiables. No invierte en ellos, no los escucha, no los respeta como profesionales, y después se sorprende de que los resultados sean desastrosos.

### 1.5 Primera Infancia: La Ventana Que el Sistema Ignora

Hay un dato de la neurociencia que debería estar en la tapa de cada documento de política educativa argentina: el **80% del desarrollo cerebral** de un ser humano ocurre entre los 0 y los 3 años. No entre los 6 y los 18 — que es cuando la escuela entra en acción. Entre los 0 y los 3. Antes de que el sistema educativo se entere de que ese chico existe.

James Heckman, premio Nobel de Economía, demostró con evidencia longitudinal de décadas que la inversión en primera infancia produce el mayor retorno de cualquier intervención social: **13 dólares por cada dólar invertido** (Heckman Equation, datos del Perry Preschool Project y del Abecedarian Project). Trece a uno. Ninguna otra inversión pública se acerca. Y sin embargo, la Argentina no tiene una política nacional integral de primera infancia.

**TABLA 3b: La Brecha de Primera Infancia**

| Indicador | Argentina | Países con mejor desempeño | Brecha |
|---|---|---|---|
| Cobertura de educación 0-2 años | <10% (sector público) | Dinamarca: 65%. Francia: 50% | Abismal |
| Cobertura de educación 3-4 años | ~75% (obligatoria desde 2015 pero con déficit de vacantes) | OCDE promedio: 87%. Francia: 100% | Significativa |
| Inversión pública en primera infancia (% del PBI) | ~0.3% (estimado) | OCDE promedio: 0.7%. Suecia: 1.6% | ~50% del promedio OCDE |
| Porcentaje de niños 0-3 en situación de pobreza | ~55% | OCDE promedio: ~15% | 3.5× peor |
| Centros de Desarrollo Infantil públicos | ~3.500 (fragmentados entre Nación, provincias, municipios, ONGs) | Sin estándar nacional unificado | Fragmentación total |
| Profesionalización de cuidadores 0-3 | Sin requisito nacional uniforme | Dinamarca: título terciario obligatorio | Sin estándar |

PLANEDU aborda esta brecha con los **Centros de Desarrollo Temprano (CDT)** — espacios profesionalizados de estimulación y cuidado para niños de 0 a 3 años, integrados al sistema de salud pública y ubicados en cada barrio. No son guarderías. Son el primer eslabón de la cadena educativa. Se detallan en la Sección 7.

### 1.6 El Costo de la Ignorancia: Proyección a 25 Años

**TABLA 4: El Precio de la Ignorancia — Lo Que La Argentina Pierde Por No Educar**

| Dominio de Costo | Costo Anual Estimado | Metodología de Cálculo | Proyección 25 Años |
|---|---|---|---|
| Productividad laboral perdida | USD 15.000–25.000M | Hanushek & Woessmann (2015): cada desviación estándar de mejora en PISA = +2% de crecimiento del PBI a largo plazo. Argentina está 1.5 DE debajo del promedio OCDE | USD 500.000–800.000M |
| Fuga de cerebros | USD 3.000–5.000M | ~30.000 profesionales/año emigran (INDEC). Costo promedio de formación ~USD 100-150K/persona | USD 100.000–150.000M |
| Costo de salud por ignorancia | USD 5.000–8.000M | Cutler & Lleras-Muney (2006): cada año adicional de educación reduce mortalidad 1.8%. Menor prevención = más gasto hospitalario | USD 150.000–250.000M |
| Criminalidad y seguridad | USD 8.000–12.000M | Lochner & Moretti (2004): graduación secundaria reduce probabilidad de encarcelamiento 11%. Menos educación = más gasto en policía, cárceles, justicia | USD 250.000–350.000M |
| Desempleo estructural | USD 10.000–15.000M | Personas formadas para un mundo que no existe: no calificadas para los trabajos que sí hay | USD 300.000–400.000M |
| Pérdida de innovación | USD 5.000–10.000M | Argentina produce 0.3 patentes per cápita vs. 3.0 de Corea del Sur (10× menos). Correlación directa con calidad educativa | USD 200.000–300.000M |
| **TOTAL ESTIMADO** | **USD 50.000–75.000M/año** | **~10-15% del PBI** | **USD 1.500.000–2.250.000M** |

Y hay un costo que ninguna tabla captura: el talento desperdiciado de millones de personas que nunca descubrieron lo que podían ser. ¿Cuántos científicos perdimos? ¿Cuántos artistas? ¿Cuántos emprendedores? No lo sabremos nunca.

### 1.7 La Trampa del Sistema Actual

¿Por qué no cambia? No por falta de diagnóstico — está hecho hace décadas. No por falta de recursos — la Argentina gasta más que la mayoría de los países latinoamericanos. No por falta de modelos — Finlandia, Singapur, Estonia ya demostraron que otra educación es posible. No cambia porque el sistema actual es una **trampa de equilibrio estable**: beneficia a todos los actores lo suficiente como para que ninguno quiera cambiar, aunque perjudica a la sociedad en su conjunto.

- Los **sindicatos docentes** negocian salarios, no calidad. Su poder depende de afiliados, no de resultados.
- Los **políticos** necesitan que el sistema funcione lo suficiente para evitar crisis, pero no tan bien como para que la gente deje de necesitarlos. Un pueblo educado es difícil de manipular.
- Las **editoriales** viven de vender manuales estandarizados. Educación por proyectos y plataformas abiertas destruye su modelo.
- Los **padres** muchas veces no saben que el sistema es malo porque ellos mismos fueron formados por el mismo sistema.
- Los **docentes**, atrapados en la supervivencia, no tienen energía para pelear por cambios sistémicos.

PLANEDU rompe esa trampa — no con una reforma gradual que el sistema pueda absorber y neutralizar, sino con un modelo alternativo tan poderoso, tan visible y tan exitoso que haga imposible seguir fingiendo que lo viejo funciona.

---

## SECCIÓN 2: LECCIONES DEL MUNDO — QUIÉN LO HIZO Y QUÉ APRENDIMOS

> *"No copiamos. Aprendemos. Y después hacemos algo que el mundo no vio."*

### 2.1 Los Éxitos: Países que Transformaron su Educación

**TABLA 5: Transformaciones Educativas Exitosas en el Mundo**

| País | Programa | Período | Qué Hicieron | Resultado | Lección para PLANEDU |
|---|---|---|---|---|---|
| **Finlandia** | Reforma integral del sistema educativo | 1970–2000 | Profesionalización docente radical (maestría obligatoria, salario competitivo, selección del top 10%). Eliminación de exámenes estandarizados hasta los 16. Autonomía escolar. Confianza en el docente. | Top 5 PISA consistentemente. Equidad educativa entre las mejores del mundo. Profesión docente entre las más prestigiosas. | **La clave es el docente.** Todo empieza y termina con la calidad del profesional frente al aula. Pagá bien, formá bien, respetá — y el sistema funciona. |
| **Singapur** | Thinking Schools, Learning Nation | 1997–presente | Reclutamiento del tercio superior de graduados para docencia. Salarios equivalentes a ingeniería. 100 horas/año de formación continua. Currículo orientado al pensamiento, no a la memorización. | De país tercermundista a top 1-3 en PISA en una generación. PIB per cápita ×30 en 50 años. | **Co-diseño con el sector productivo.** El sistema educativo se diseña CON las empresas que van a emplear a los egresados. Sin eso, formás gente para puestos que no existen. |
| **Estonia** | Transformación digital educativa | 2000–presente | Internet como derecho constitucional. Programación desde 1er grado. Plataformas educativas digitales nacionales. Docentes capacitados en tecnología. | Top 5 PISA en Europa. El país más digitalizado del mundo. Startup per cápita más alta de Europa. | **Tecnología como infraestructura, no como gadget.** Estonia no repartió laptops — construyó un ecosistema digital. PLANEDU hace lo mismo con la PAA. |
| **Ontario, Canadá** | Ontario Literacy and Numeracy Strategy | 2003–2013 | Foco implacable en lectura y matemáticas tempranas. Formación docente intensiva. Liderazgo escolar profesionalizado. Datos públicos en tiempo real. | Mejora de 12 puntos porcentuales en lectura y matemáticas en 10 años. Modelo estudiado mundialmente. | **Foco y persistencia.** No intentaron cambiar todo a la vez — se enfocaron en lo básico y sostuvieron 10 años sin interrupciones políticas. |
| **Corea del Sur** | Modernización educativa | 1960–2000 | Inversión masiva en educación (8% del PBI en los años 60-70). Presión cultural extrema por rendimiento. Docentes como profesión de élite. | De país agrario a potencia tecnológica en una generación. Top 5 PISA. | **Advertencia: el costo humano.** Corea logró resultados pero a un costo psicológico brutal: tasas de suicidio adolescente entre las más altas del mundo. PLANEDU no quiere ese modelo. |

### 2.2 Los Fracasos: Reformas que No Funcionaron

**TABLA 6: Reformas Educativas que Fracasaron**

| País | Programa | Período | Qué Hicieron | Por Qué Fracasó | Lección para PLANEDU |
|---|---|---|---|---|---|
| **EE.UU.** | No Child Left Behind (NCLB) | 2002–2015 | Exámenes estandarizados obligatorios con consecuencias (escuelas que no mejoran pierden fondos). Foco en test scores. | "Teaching to the test": las escuelas dejaron de enseñar y empezaron a entrenar para exámenes. La creatividad colapsó. Las escuelas pobres fueron las más castigadas. | **Nunca midas lo fácil en vez de lo importante.** Si evaluás con exámenes de memoria, el sistema produce memorizadores. PLANEDU evalúa con portfolios de creación. |
| **Reino Unido** | Academies & Free Schools | 2000–presente | Privatización parcial: escuelas con gestión privada y fondos públicos. Competencia entre escuelas. | Resultados mixtos. La calidad depende del operador, no del modelo. Segregación aumentó. Las escuelas "free" en zonas ricas florecieron; en zonas pobres, no. | **La competencia no sustituye la calidad.** Sin docentes excelentes, el modelo de gestión es irrelevante. La escuela no es una empresa. |
| **Chile** | Sistema de vouchers | 1981–presente (reformado 2015) | Vouchers universales para elegir entre escuelas públicas y privadas. Competencia como motor de calidad. | Segregación socioeconómica extrema: los ricos en escuelas de élite, los pobres en escuelas residuales. La "elección" fue una ilusión para los que no tenían opciones reales. PISA mejoró poco. | **PLANEDU NO propone vouchers.** El financiamiento sigue siendo público, directo, estatal. Lo que cambia es QUÉ se enseña, no QUIÉN paga. |
| **Suecia** | Free Schools (Friskolor) | 1992–presente | Escuelas privadas con fondos públicos. Libre elección. | Caída sostenida en PISA desde 2000. Aumento de desigualdad. Las cadenas privadas priorizaron rentabilidad sobre calidad. | **El mercado no optimiza la educación.** Optimiza ganancias. Son dos funciones objetivo diferentes. |

### 2.3 Los Fracasos Argentinos

**TABLA 7: Las Reformas Argentinas que No Funcionaron**

| Reforma | Año | Qué Prometió | Qué Pasó | Por Qué Fracasó |
|---|---|---|---|---|
| **Ley Federal de Educación (24.195)** | 1993 | Modernización curricular, extensión de obligatoriedad, reorganización de ciclos | Cada provincia implementó diferente. Fragmentación total. Caos curricular. Desigualdad interprovincial se profundizó. | **Descentralización sin recursos ni estándares.** Se les dijo a las provincias "ahora la educación es suya" sin darles plata ni herramientas. |
| **Ley de Educación Nacional (26.206)** | 2006 | Unificación del sistema, obligatoriedad hasta los 18, jornada extendida, formación docente | La unificación fue nominal. La jornada extendida llegó a <15% de las escuelas. La formación docente cambió de nombre pero no de calidad. | **Ley sin implementación.** La ley era razonable. Lo que faltó: institucionalidad, presupuesto protegido, y rendición de cuentas. PLANEDU aprende: crea la ANCE como ente autónomo. |
| **Conectar Igualdad** | 2010–2018 | Una laptop por alumno. Cierre de brecha digital. | Se repartieron millones de netbooks. Muchas se rompieron. Muchas no tenían internet. Los docentes no sabían usarlas. No hubo cambio pedagógico. | **Tecnología sin pedagogía = fierro caro.** Repartir dispositivos sin cambiar cómo se enseña es como darle un bisturí a alguien que no es cirujano. PLANEDU aprende: la PAA es pedagogía primero, tecnología después. |
| **Escuelas del Futuro (piloto 2017)** | 2017–2019 | Innovación pedagógica, proyectos interdisciplinarios, tecnología | Piloto en ~3.000 escuelas. Resultados prometedores pero abandonado por cambio de gobierno. | **Sin blindaje institucional, cada gobierno empieza de cero.** La ANCE de PLANEDU tiene mandato de ley y mandatos escalonados que no coinciden con el ciclo electoral. |

### 2.4 El Patrón: Qué Tienen en Común Todos los Éxitos

De los éxitos internacionales — Finlandia, Singapur, Estonia, Ontario — emergen cinco constantes sin excepción:

1. **El docente primero.** Todos los éxitos empezaron por profesionalizar, dignificar y empoderar al docente. Ningún éxito lo logró sin esto.
2. **15+ años de compromiso sin interrupciones.** Finlandia tardó 30 años. Singapur 25. Ontario 10 (porque solo se enfocó en literacy). Ninguna transformación se logró en un ciclo electoral.
3. **Institución autónoma.** Un organismo técnico, blindado contra la política, con mandato de largo plazo. Sin esto, cada gobierno empieza de cero.
4. **Co-diseño con los que implementan.** Los docentes, los directores, las familias, las empresas — todos participan en el diseño. Lo que se impone desde arriba, fracasa desde abajo.
5. **Medición de lo que importa.** No exámenes estandarizados de memorización. Evaluación de capacidades reales, portfolios, inserción laboral y capacidad de contribución, bienestar. Si medís lo fácil en vez de lo importante, optimizás la métrica equivocada.

PLANEDU incorpora las cinco constantes. La ANCE es la institución autónoma. Los Maestros Creadores son el docente primero. El Pacto de la Dignidad es el co-diseño con los sindicatos. El portfolio es la medición de lo que importa. Y el proyecto ¡BASTA! es el compromiso de largo plazo — 27 planes temáticos diseñados para sobrevivir al ciclo electoral.

### 2.5 Alpha School: La Escuela que Comprimió el Tiempo y Liberó la Creación

Hay un experimento educativo en Austin, Texas, que merece un lugar en esta sección — no porque PLANEDU lo copie, sino porque demostró algo que el sistema educativo tradicional se niega a admitir: **que el contenido académico se puede dominar en una fracción del tiempo que la escuela convencional le dedica.** Y que el tiempo restante — las horas que la escuela actual desperdicia en repetición mecánica, espera pasiva y aburrimiento sistematizado — puede usarse para hacer algo infinitamente más valioso: crear.

**Alpha School** fue fundada en 2016 como una escuela K-12 privada. Su modelo se llama "2-Hour Learning" — y el nombre es literal. Los alumnos de Alpha dedican **dos horas por la mañana** al aprendizaje académico adaptativo: lectoescritura, matemáticas, ciencias, estudios sociales. Todo mediado por software con algoritmos de repetición espaciada, caminos de aprendizaje individualizados que se ajustan en tiempo real al nivel de cada estudiante, y una plataforma de orquestación llamada **Dash** que genera un plan de aprendizaje personalizado diario para cada alumno. No hay clases expositivas de 45 minutos donde 30 chicos escuchan a un adulto hablar sobre un tema que la mitad ya entendió y la otra mitad todavía no alcanza. Cada alumno trabaja en su frontera — ni más fácil ni más difícil de lo que necesita en ese momento.

Las **seis horas restantes** del día se dedican a lo que Alpha llama "workshops" — talleres rotativos de habilidades reales: producción de medios, emprendimiento estudiantil (los chicos de Alpha gestionan food trucks reales, consultoras juveniles, productoras audiovisuales), arte, diseño, trabajo manual, oratoria, liderazgo. Veinticuatro talleres rotativos de habilidades para la vida que exponen a los alumnos a un universo de experiencias que la escuela convencional ni se anima a mencionar en su currículo.

Los resultados son difíciles de ignorar. Los alumnos de Alpha **puntúan consistentemente en el percentil 98-99 de los exámenes estandarizados nacionales** — el top 1-2% del país. Con dos horas de académico por día. Sin tarea. Leelo de nuevo: dos horas. Sin tarea. Top 1-2% nacional. Lo que eso significa es devastador para la escuela tradicional: la mayor parte del tiempo que un alumno pasa en clase es **tiempo desperdiciado**. No es que los chicos necesiten menos educación — es que necesitan menos *tiempo sentados escuchando* y más *tiempo haciendo, creando, descubriendo*.

El modelo tiene una limitación obvia: Alpha es una escuela privada con un costo de entre **USD 10.000 y USD 65.000 por alumno por año**. No es escalable a un sistema público nacional con esos números. Y la intervención del docente en Alpha, aunque presente, está minimizada de una manera que PLANEDU deliberadamente rechaza.

Pero el principio subyacente es oro puro: **la tecnología adaptativa puede comprimir el dominio del contenido académico en una fracción del tiempo escolar, liberando horas para la creación, el taller, el proyecto, el emprendimiento y la conexión humana.**

**TABLA 5b: Alpha School en el Contexto de Transformaciones Educativas**

| País | Programa | Período | Qué Hicieron | Resultado | Lección para PLANEDU |
|---|---|---|---|---|---|
| **EE.UU. (Austin, TX)** | Alpha School — "2-Hour Learning" | 2016–presente | 2 horas de académico adaptativo por mañana (plataforma Dash con repetición espaciada e individualización). 6+ horas de talleres, emprendimientos reales, proyectos. Sin tarea. 24 talleres rotativos de habilidades. | Top 1-2% en exámenes estandarizados nacionales. Alumnos que gestionan emprendimientos reales a los 14 años. | **El tiempo sobra — el propósito falta.** Alpha demostró que con tecnología adaptativa, el contenido académico se domina en una fracción del tiempo convencional. La pregunta no es cuánto tiempo necesitás — es qué hacés con el tiempo que sobra. |

Lo que PLANEDU toma de Alpha — y lo que descarta:

- **Toma:** El principio de compresión académica mediante tecnología adaptativa. La liberación de horas para creación. La estructura de talleres rotativos. La eliminación de la tarea.
- **Descarta:** El modelo de docente minimizado. El costo privado. La desconexión con la comunidad.
- **Supera:** PLANEDU usa **3 horas** de bloque matutino adaptativo (no 2) porque incorpora Sesiones Socráticas con el Maestro Creador — interacción humana de alto nivel que Alpha no prioriza. El Maestro Creador en PLANEDU es **más** central al proceso, no menos. La PAA es open-source y soberana, no software propietario. El costo objetivo de PLANEDU es **USD 3.000-4.000 por alumno por año** usando infraestructura compartida ¡BASTA!, tecnología abierta y economías de escala pública. Y las 5 horas liberadas de la tarde no son solo talleres — son emprendimientos reales conectados con PLANREP, proyectos comunitarios con impacto medible, y una Escuela Abierta que sirve al barrio entero.

PLANEDU no copia a Alpha — la supera. Alpha demostró que el tiempo sobra. PLANEDU demuestra que el tiempo liberado puede encender a una generación entera.

## SECCIÓN 3: EL INGREDIENTE — POR QUÉ CAMBIARÍA UN DOCENTE, UN PADRE, UN ALUMNO

> *"Nadie cambia por un decreto. Cambian cuando ven algo mejor y sienten que lo pueden alcanzar."*

### 3.1 La Historia de Marcos

Marcos tiene 38 años y da clases de Matemáticas en una secundaria de Rosario. Lleva quince años en el sistema. Los primeros cinco fue entusiasta: preparaba clases creativas, usaba problemas del mundo real, intentaba que los chicos **entendieran**. Lo que recibió: resistencia institucional ("Marcos, seguí el programa"), indiferencia de colegas, y alumnos que lo miraban raro porque les exigía pensar.

Algunos años sus resultados eran los mejores de la escuela. Nadie le dijo nada. El sistema no tiene mecanismo para premiar la excelencia ni para detectar el deterioro. Todos cobran lo mismo, hagan lo que hagan.

Un día de 2024, el hijo de Marcos — 12 años — le mostró una plataforma de aprendizaje con IA que le explicaba ecuaciones cuadráticas mejor que Marcos en clase. Marcos sintió dos cosas simultáneas: miedo y alivio. Miedo porque una máquina hacía una parte de su trabajo mejor que él. Alivio porque vislumbró la posibilidad de dejar de hacer la parte que odiaba — la transmisión mecánica — y dedicarse a lo que lo hizo elegir esta profesión: **conectar con los chicos, hacerlos pensar, acompañarlos, ser mentor.**

Ese fue el instante de Marcos.

### 3.2 Los Argumentos

**Para el docente — La dignidad:** PLANEDU propone que el docente argentino gane lo mismo que un ingeniero junior. Un piso salarial de USD 1.200-1.500/mes indexado. La AI co-tutor lo libera de la parte mecánica. El reconocimiento por mérito le da un horizonte de carrera. El prestigio profesional le devuelve la razón por la que eligió enseñar.

**Para los padres:** ¿Querés que tu hijo termine sabiendo leer de verdad, hablar inglés, pensar por sí mismo, crear cosas con sus manos, y conocerse lo suficiente como para elegir una vida que lo haga feliz? ¿O que memorice las capitales de Europa y la clasificación de los vertebrados?

**Para los alumnos:** ¿Te aburre la escuela? PLANEDU propone una escuela donde vos elegís tu ritmo, donde aprendés haciendo, donde creás cosas reales, y donde descubrís quién sos. ¿Demasiado bueno para ser verdad? En Finlandia funciona así desde hace treinta años. No es utopía. Es decisión política.

---

## SECCIÓN 4: EL CAMBIO DE PARADIGMA — LA ESCUELA COMO TALLER DE HUMANIDAD

### 4.1 Redefinir la Categoría

PLANEDU no propone mejorar la escuela. Propone cambiar la **categoría** de lo que llamamos escuela. De fábrica de ciudadanos alfabetizados a **Taller de Humanidad**.

**TABLA 8: Escuela Fábrica vs. Taller de Humanidad**

| Dimensión | Escuela Fábrica (actual) | Taller de Humanidad (PLANEDU) |
|---|---|---|
| Propósito | Transmitir información | Desarrollar capacidades humanas completas |
| Modelo mental | Alumno = recipiente vacío | Alumno = fuego que encender |
| Currículo | Materias aisladas, enciclopédico | Siete Capacidades integradas, proyectos reales |
| Progresión | Por edad | Por dominio |
| Evaluación | Exámenes de memorización | Portfolio de creaciones |
| Rol del docente | Transmisor | Maestro Creador: mentor, diseñador, guía |
| Tecnología | Ausente o marginal | AI como co-tutor personalizado |
| Horario | Rígido, 4-5 horas | Flexible, 8-14 horas disponibles |
| Estructura diaria | 4-5 horas de clases pasivas + tarea para el hogar | Modelo 3+5: 3h de dominio adaptativo (PAA + Maestro Socrático) + 5h de talleres, proyectos y emprendimientos. Sin tarea |
| Relación comunidad | Cerrada, aislada | Abierta, integrada, sirve a toda la comunidad |
| Idiomas | Español + inglés deficiente | Español + inglés fluido + tercera lengua |
| Egresado ideal | Persona con título | Persona con portfolio que demuestra capacidades para crear valor, contribuir a su comunidad, y diseñar una vida con sentido — independientemente de su situación laboral |

### 4.2 Las Siete Capacidades

**1. CREAR** — Todo lo que importa fue creado por alguien. Integra arte, diseño, ingeniería de producto, emprendimiento, programación creativa. El **corazón** del currículo. Cada año, cada alumno crea algo real.
  - *Crear sentido*: no solo crear objetos, obras o proyectos sino diseñar tu vida como tu obra maestra
  - *Crear contribución*: diseñar formas de aportar valor a tu comunidad que no requieren un empleador

**2. CUIDAR** — Salud, nutrición, inteligencia emocional, ecología práctica, relación con la tierra (integración con PLANISV), resolución de conflictos, cuidado de personas.

**3. PENSAR** — Matemática aplicada, lógica, estadística, pensamiento científico, detección de falacias, pensamiento sistémico, filosofía práctica, toma de decisiones bajo incertidumbre.

**4. COMUNICAR** — Español avanzado, inglés fluido (objetivo B2/C1 a los 16), tercer idioma opcional (puede ser lengua originaria), comunicación visual, debate, escucha activa.

**5. CONSTRUIR** — Carpintería, electricidad, mecánica, fabricación digital, programación, robótica, cultivo. La inteligencia de las manos al centro de la educación.

**6. COLABORAR** — Trabajo en equipo real, liderazgo situacional, negociación, gestión de proyectos, participación cívica, organización comunitaria.

**7. CONOCER** — Ciencias integradas, historia y culturas, saberes de pueblos originarios (no como folclore sino como conocimiento valioso), **autoconocimiento** y desarrollo personal, ética, astronomía y conciencia cósmica.
  - *Autoconocimiento existencial*: quién soy más allá de lo que hago por trabajo
  - *Alfabetización económica post-laboral*: entender fideicomisos de propósito perpetuo, DNP, economía de contribución, licencia social de automatización
  - *Pensamiento de futuros*: scenario planning como habilidad ciudadana — no predecir el futuro sino prepararse para múltiples futuros posibles

### 4.3 Aprendizaje por Dominio

En el sistema actual, un alumno "aprueba" con un 4 sobre 10 — el 40% del mínimo. Es una mentira institucionalizada. PLANEDU reemplaza la progresión por edad con la **progresión por dominio**: avanzás cuando demostrás que sabés. La AI co-tutor identifica exactamente qué no entendés y te lo enseña a tu ritmo. La consecuencia: **nadie se recibe sin saber**. El diploma certifica capacidades reales.

### 4.4 Creación como Evaluación: El Portfolio

- A los 8 años: un cuento escrito e ilustrado, un objeto de madera construido, un huerto plantado, una presentación oral, un proyecto colaborativo.
- A los 12: un cortometraje, un programa funcional, un ensayo argumentativo, una conversación en inglés, un proyecto comunitario.
- A los 16: un emprendimiento real, una investigación científica, una obra artística, un **Proyecto Capstone** que integre múltiples capacidades e impacte la comunidad.

### 4.5 Leer para Encender: El Pilar Cero de la Transformación Educativa

> *"Sin lectura, nada se enciende. Sin lectura, las Siete Capacidades son siete puertas cerradas. Sin lectura, la PAA es una pantalla en blanco. Sin lectura, la escuela sigue apagando en vez de encender."*

#### 4.5.1 "Sin Lectura, Nada se Enciende"

Antes de hablar de talleres, de emprendimientos, de la PAA, de Sesiones Socráticas, de portfolios — hay que hablar de algo que debería dar vergüenza a todos los que alguna vez gestionaron la educación argentina: **el 46% de los alumnos de 15 años no alcanza el nivel mínimo de comprensión lectora** (PISA 2022, Nivel 2). No el nivel avanzado. No el nivel intermedio. El nivel *mínimo*. Casi la mitad de los adolescentes argentinos no puede leer un texto moderadamente complejo y entender lo que dice.

Y eso es el promedio nacional. Cuando mirás por nivel socioeconómico, la imagen es una catástrofe: en el quintil más bajo, la analfabetización funcional llega a **~70%** (Argentinos por la Educación, informes 2022-2023). Siete de cada diez pibes del sector más pobre no pueden leer de verdad. Pueden decodificar letras, armar palabras, leer una oración — pero no pueden leer un contrato de alquiler y entender qué firman. No pueden leer un prospecto médico y saber qué tomar. No pueden leer una boleta electoral y comprender qué están votando. Son ciudadanos de una democracia que no pueden entender por qué votan.

Esto no es un problema entre muchos. No es un ítem en una lista de pendientes. **Es EL problema fundacional.** Cada innovación que PLANEDU propone — el modelo 3+5, los talleres, los emprendimientos, el portfolio, la PAA, las Sesiones Socráticas, la Escuela Abierta — depende de que los alumnos sepan leer. Un chico que no lee no puede usar la PAA. No puede participar de una Sesión Socrática. No puede escribir un plan de negocio para su emprendimiento. No puede leer un plano en el taller de carpintería. No puede analizar un estudio de caso en el laboratorio de pensamiento. No puede hacer *nada* de lo que PLANEDU promete.

La lectura no es una de las Siete Capacidades. Es la **condición previa** de las siete. Es el oxígeno. Sin oxígeno, no hay fuego. Y PLANEDU existe para encender fuegos.

Por eso "Leer para Encender" no es la Sección 4.5 por casualidad. Es el **Pilar Cero** — lo que tiene que funcionar antes de que todo lo demás pueda empezar a funcionar.

#### 4.5.2 La Estrategia Dual: Motor + Inmersión

PLANEDU ataca el analfabetismo funcional con dos estrategias simultáneas que operan en capas complementarias:

**MOTOR — El Motor de Aceleración Lectora PAA (para alumnos por debajo del nivel)**

Para cada alumno que entra a una Escuela del Futuro leyendo por debajo de su nivel esperado, la PAA activa un módulo intensivo de aceleración lectora con las siguientes características:

1. **Diagnóstico de entrada.** Evaluación adaptativa que determina el nivel exacto de lectura del alumno — no su grado escolar, su nivel real. Un chico de 12 años puede estar leyendo a nivel de 8. Necesitamos saberlo desde el día uno, sin vergüenza, sin estigma, con precisión clínica.

2. **Dificultad adaptativa en la zona de desarrollo próximo.** El módulo ajusta la complejidad del texto en tiempo real para mantener al alumno en la franja donde el desafío es alto pero alcanzable — ni tan fácil que aburre, ni tan difícil que frustra. Vygotsky tenía razón: se aprende en la frontera, no en el centro de lo que ya sabés.

3. **Repetición espaciada para vocabulario y comprensión.** Cada palabra nueva, cada estructura gramatical, cada patrón de comprensión se refuerza con intervalos optimizados — la misma técnica que usa Alpha School para contenido académico, aplicada al acto más fundamental de todos: leer.

4. **Exposición multi-género.** No se aprende a leer leyendo un solo tipo de texto. El Motor expone al alumno a ficción, no ficción, periodismo, poesía, textos técnicos, instrucciones, formularios — y a la literatura argentina que debería ser patrimonio de cada ciudadano: Borges, Cortázar, Walsh, Storni, Ocampo, Saer, Heker, Sacheri, Schweblin, autores contemporáneos que demuestran que leer no es una obligación escolar sino una de las experiencias más potentes que un ser humano puede tener.

5. **Intensidad: 45-60 minutos por día como módulo PAA matutino primario** hasta que el alumno alcance el umbral de nivel. No es un complemento. No es optativo. Es la *primera prioridad* del bloque matutino para todo alumno que esté por debajo del nivel.

**Meta: el 80% de los alumnos por debajo del nivel alcanzan el nivel esperado dentro de los 18 meses** de ingreso a una Escuela del Futuro.

**INMERSIÓN — Lectura Integrada en las Siete Capacidades (para todos los alumnos)**

La lectura no se enseña solo en el bloque matutino. Se **respira** en cada taller, cada proyecto, cada emprendimiento. Porque la lectura no es una materia — es el medio a través del cual se accede a todo lo demás:

| Capacidad | Lectura Integrada — Ejemplos |
|---|---|
| **CREAR** | Briefs de diseño, planes de negocio, análisis de tendencias, críticas artísticas, patentes, guiones |
| **CUIDAR** | Instrucciones médicas, prospectos farmacéuticos, protocolos de primeros auxilios, informes ecológicos, guías de nutrición |
| **PENSAR** | Papers científicos, análisis estadísticos, argumentaciones filosóficas, estudios de caso, informes de investigación |
| **COMUNICAR** | Artículos periodísticos, discursos, entrevistas transcriptas, ensayos, scripts de podcast, obras de teatro |
| **CONSTRUIR** | Manuales técnicos, planos, especificaciones de materiales, instrucciones de seguridad, esquemas eléctricos |
| **COLABORAR** | Propuestas de proyecto, actas de reunión, cartas formales, minutas, informes de mediación |
| **CONOCER** | Biografías, narrativa histórica, textos de pueblos originarios, ensayos filosóficos, atlas, relatos de viajes |

La lectura no es el taller de las 8:15. Es el oxígeno de las 14 horas que la Escuela del Futuro está abierta.

#### 4.5.3 El Sistema de Umbrales

No todos los alumnos necesitan la misma intensidad de intervención. "Leer para Encender" opera con un sistema de umbrales que asigna recursos proporcionalmente a la urgencia:

**TABLA 10: Sistema de Umbrales de Lectura — Asignación de Recursos**

| Nivel de Lectura | Definición | Asignación PAA Matutina | Apoyo Adicional | Tiempo de Recuperación Objetivo |
|---|---|---|---|---|
| **Crítico** (3+ años por debajo del nivel) | El alumno decodifica pero no comprende. No puede leer un texto de dos párrafos y explicar la idea central. | 60 min/día como módulo PAA prioritario | Tutor humano de lectura 2×/semana + Programa de Alfabetización Familiar + biblioteca curada personalizada | 18-24 meses |
| **Por debajo del nivel** (1-3 años por debajo) | Lee con dificultad. Comprende textos simples pero no puede inferir, comparar ni argumentar desde lo leído. | 45 min/día como módulo PAA primario | Compañeros lectores ("buddy system") + biblioteca curada + monitoreo quincenal del Maestro | 12-18 meses |
| **En nivel** | Lee con fluidez y comprensión adecuada para su edad. Puede usar textos como herramienta en talleres y proyectos. | Lectura integrada en todas las Capacidades (mantenimiento) | Desafíos de género literario + escritura creativa | Mantenimiento continuo |
| **Por encima del nivel** | Lee por encima de lo esperado. Tiene capacidad de análisis crítico y producción escrita avanzada. | Lectura como herramienta de profundización | Talleres avanzados de escritura + mentoría en producción editorial + desafíos de investigación | Enriquecimiento continuo |

La clave del sistema es que **nadie se estanca y nadie se aburre.** El alumno crítico recibe la intervención más intensa y avanza lo más rápido posible. El alumno avanzado no espera — recibe desafíos que lo llevan más lejos. Y todos, absolutamente todos, leen todos los días en cada taller, porque la lectura no es el remedio — es la respiración.

#### 4.5.4 Encender en Casa: El Programa de Alfabetización Familiar

Hay una verdad incómoda que la escuela argentina evita decir en voz alta: **el nivel de lectura de un chico depende más de lo que pasa en su casa que de lo que pasa en el aula.** Los datos son brutales. Un niño que crece en un hogar con libros, donde los adultos leen, donde se conversa sobre lo que se lee, llega a primer grado con una ventaja de vocabulario de hasta 30 millones de palabras sobre un niño de un hogar donde no se lee (Hart & Risley, 1995). Treinta millones. Y la escuela, con cuatro horas de clase por día, no puede compensar esa brecha sola.

PLANEDU no esquiva esa verdad — la enfrenta. El Programa de Alfabetización Familiar "Leer para Encender en Casa" opera en seis frentes simultáneos:

**1. PAA para padres y cuidadores.** La misma plataforma que usan los alumnos tiene un módulo para adultos: "Leer para Encender — Familias". Adaptado a las necesidades reales de los adultos: leer un contrato, entender un formulario de ANSES, interpretar un recibo de sueldo, seguir instrucciones médicas. Aprender a leer mejor no tiene edad — y ningún padre debería sentir vergüenza por hacerlo.

**2. Círculos de lectura comunitarios.** En los horarios de Escuela Abierta (17:00-21:00), la Escuela del Futuro abre espacios para círculos de lectura del barrio. Vecinos que se juntan a leer y conversar. No es un programa de alfabetización con olor a caridad — es un espacio de cultura con olor a café.

**3. Alianzas intergeneracionales de lectura.** El chico le lee al abuelo. El abuelo le cuenta historias orales al chico. Se cruzan mundos. El alumno practica lectura en voz alta con un público que lo ama incondicionalmente. El abuelo comparte saberes que ningún libro contiene. Las dos generaciones se encuentran en un espacio que la vida moderna les había robado.

**4. Desafíos familiares de lectura.** Rachas de lectura familiar (días consecutivos donde al menos un miembro de la familia lee 20+ minutos), club de libros del hogar (la familia elige un libro por mes y lo discute en la mesa), entradas compartidas en el Portfolio Ciudadano del alumno ("Mi mamá y yo leímos *Crónica de una muerte anunciada*. Esto es lo que pensamos").

**5. Talleres de crianza lectora.** Sesiones prácticas para padres y cuidadores: cómo crear un ambiente de lectura en casa con recursos mínimos, cómo leerle a un hijo de 2 años, cómo acompañar a un adolescente que odia leer sin convertirlo en una batalla. No se trata de juzgar a las familias — se trata de darles herramientas que nadie les dio.

**6. Conexión con los CDT (0-3 años).** La exposición temprana a la lectura empieza ANTES de la escuela. Los Centros de Desarrollo Temprano incorporan lectura en voz alta como actividad central desde los primeros meses de vida. Cuando ese chico llega a primer grado, ya tiene miles de horas de exposición al lenguaje escrito.

**Meta: 50% de las familias participan activamente en al menos una de estas líneas dentro de los 3 años de apertura de cada Escuela del Futuro.**

Esto es lo más difícil de todo "Leer para Encender" — porque es cambiar hábitos familiares. Pedirles a familias que hagan cosas que no están acostumbradas a hacer. Pero la alternativa es peor: pretender que la escuela puede compensar sola lo que el hogar no aporta. No puede. La escuela y la familia tienen que encenderse juntas.

#### 4.5.5 Gamificación e Incentivos

Decirle a un chico de 13 años que leer es importante no funciona. Decírselo tres veces tampoco. La lectura tiene que ser **atractiva, competitiva, social y gratificante** — especialmente para los que más la resisten.

"Leer para Encender" incorpora una capa de gamificación diseñada para activar la motivación intrínseca sin infantilizarla:

- **Rachas de lectura.** Días consecutivos con 30+ minutos de lectura registrada en la PAA. La racha es visible en el perfil del alumno. Perderla duele. Mantenerla genera orgullo. Simple y efectivo.
- **Insignias de explorador de géneros.** Cada género literario es un territorio por explorar. Cinco géneros leídos = insignia de explorador. Diez = cartógrafo literario. Todos los géneros = enciclopedista. Los chicos coleccionan experiencias, no puntos vacíos.
- **Desafíos comunitarios.** "1.000 libros leídos colectivamente este semestre." El contador es visible en la entrada de la Escuela del Futuro. La meta es de todos. El logro es compartido. La lectura deja de ser un acto solitario y se vuelve un proyecto colectivo.
- **Desbloqueo de talleres avanzados.** Algunos talleres avanzados requieren un umbral de lectura como prerrequisito práctico — no como castigo. No podés hacer carpintería avanzada si no podés leer planos. No podés participar del laboratorio de datos si no podés leer un informe estadístico. No es que te prohibimos el taller por no leer — es que necesitás leer para poder hacer lo que el taller exige. Eso convierte la lectura de obligación abstracta en herramienta concreta.
- **Recompensas físicas.** Elegir un libro para la biblioteca personal. Visita a una librería. Participación en un concurso de escritura. Publicación de un cuento en la revista de la Escuela del Futuro. Cosas tangibles que dicen: *lo que leíste importa*.

**Para alumnos mayores (12-18):** La gamificación se adapta a la dignidad del adolescente. Modo de práctica anónimo para los que no quieren que se note que están en nivel bajo. Contenido apropiado para la edad — no cuentos infantiles para un chico de 15. Desafíos entre pares enmarcados como competencia legítima, no como juego de nenes. La dignidad del alumno es innegociable — especialmente la del alumno que más atrás viene.

#### 4.5.6 Plan de Transición para Alumnos Actuales

Las Escuelas del Futuro no van a abrir sus puertas y encontrar alumnos que leen perfecto. Van a recibir a los alumnos que el sistema actual les entregue — y el sistema actual les entrega un 46% por debajo del mínimo. La transición requiere un plan de emergencia:

**2027-2028 (tranche-1) de cada nueva EdF:** Sprint de alfabetización de emergencia. Todo alumno por debajo del nivel recibe **60-90 minutos diarios** de Motor de Aceleración Lectora como primera prioridad del bloque matutino. Esto es más del 50% del bloque matutino dedicado exclusivamente a lectura. Es agresivo. Es necesario. Sin este sprint, nada de lo que viene después funciona.

**2029+ (tranche-2 entrada):** A medida que el pipeline madura — los CDT alimentan primer grado con chicos que ya tienen exposición temprana a la lectura, el Programa Familiar estabiliza los hogares, los alumnos que pasaron por el sprint llegan a nivel — la proporción de intervención intensiva baja naturalmente. El Motor sigue activo para los que lo necesitan, pero la Inmersión se convierte en el modo dominante.

**Tutores humanos de lectura:** Para los alumnos en nivel Crítico, la PAA no alcanza sola. PLANEDU incorpora un tutor humano de lectura por cada 15 alumnos en nivel Crítico. Estos tutores pueden ser Maestros Creadores en formación, estudiantes universitarios de Letras en práctica profesional, o voluntarios capacitados del programa Escuela Abierta. La tecnología es poderosa. Pero un ser humano que se sienta al lado de un chico y lee con él — eso es irremplazable.

> *"Leer para Encender no es un programa de lectura. Es la condición previa de todo lo demás. Es el permiso de entrada al futuro. Y cada chico argentino tiene derecho a ese permiso."*

### 4.6 El Modelo 3+5: Tres Horas de Dominio Adaptativo, Cinco Horas de Creación Viva

> *"Alpha demostró que el tiempo sobra. PLANEDU demuestra que el tiempo liberado puede encender a una generación entera."*

#### 4.6.1 El Principio

Alpha School comprimió el dominio académico en dos horas diarias y obtuvo resultados en el top 1-2% nacional. PLANEDU toma ese principio y lo adapta con tres diferencias fundamentales:

**Primero:** PLANEDU usa **3 horas** de bloque matutino adaptativo — un 50% más que Alpha — porque creemos en **más** intervención humana, no en menos. La media hora de Sesión Socrática con el Maestro Creador no es un complemento decorativo — es el corazón pedagógico del modelo. La PAA entrega el *qué*: contenido personalizado, repetición espaciada, caminos individualizados. El Maestro Creador entrega el *por qué*: significado, curiosidad, conexión, provocación intelectual, acompañamiento humano. Una IA puede enseñarte a resolver una ecuación cuadrática. Un Maestro Creador puede hacerte sentir que resolver ecuaciones cuadráticas importa.

**Segundo:** Las **5 horas de la tarde** no son un recreo largo. Son la jornada más importante del día — talleres de las Siete Capacidades, proyectos comunitarios con impacto real, emprendimientos estudiantiles conectados con la infraestructura PLANREP, y una Escuela Abierta que extiende el aprendizaje hasta las 21:00 para toda la comunidad.

**Tercero:** Todo el modelo 3+5 **depende de que "Leer para Encender" funcione primero.** Un bloque matutino adaptativo sin alumnos que lean es una pantalla encendida frente a ojos que no pueden decodificarla. Un taller de carpintería sin alumnos que lean planos es un espacio con herramientas que nadie puede usar. La Sección 4.5 no es un accesorio de la 4.6 — es su fundamento.

#### 4.6.2 La Mañana (7:00-10:00) — "Dominio Adaptativo"

El bloque matutino es donde la PAA — el "Dash Argentino" — hace su trabajo más potente. Cada mañana, la plataforma genera un **camino de aprendizaje diario personalizado** para cada alumno basado en su nivel actual, sus áreas de fortaleza y debilidad, su ritmo de progresión, y los objetivos de dominio pendientes. Ningún alumno hace lo mismo que su compañero. Cada uno trabaja en su frontera.

**TABLA 11: Estructura del Bloque Matutino por Grupo de Edad**

| Horario | Edades 6-9 | Edades 10-13 | Edades 14-18 |
|---|---|---|---|
| **7:00-7:45** | PAA Adaptativa: Lectoescritura + Numeración (individualizado). *Leer para Encender* como módulo prioritario para los que están por debajo del umbral | PAA Adaptativa: PENSAR + COMUNICAR (caminos individualizados). Motor de Aceleración Lectora activo para los que lo necesitan | PAA Adaptativa: Contenido avanzado en área elegida por el alumno. Módulos de profundización |
| **7:45-8:30** | Sesión Socrática con el Maestro: Exploración grupal conectada con lo que la PAA detectó. El Maestro trabaja con los temas donde el algoritmo identificó confusión compartida | Sesión Socrática: Aprendizaje basado en problemas, debates estructurados, razonamiento colaborativo. El Maestro trae problemas del mundo real que conectan con lo que la PAA está enseñando | Sesión Socrática: Seminario de profundidad, enseñanza entre pares (los que dominan un tema se lo enseñan a otros), análisis de problemas reales de la comunidad |
| **8:30-9:15** | PAA: Repaso con repetición espaciada de lo trabajado + módulo de inglés inmersivo (canciones, cuentos, juegos en inglés) | PAA: Repetición espaciada de contenido clave + inmersión en inglés (videos, artículos adaptados, conversación con IA en inglés) | PAA: Repetición espaciada + módulo de alfabetización post-laboral (fideicomisos, DNP, economía de contribución — ver Sección 5) |
| **9:15-9:45** | Pausa de movimiento + merienda. Los chicos se mueven, juegan, comen | Pausa + discusión libre entre pares. Espacio no estructurado para procesar lo aprendido | Pausa + estudio autodirigido. Los alumnos eligen qué revisar o explorar |
| **9:45-10:00** | PAA: Exploración gamificada a ritmo propio. Juegos educativos, desafíos de lógica, lecturas elegidas por el alumno | PAA: Profundización en un tema de interés personal — la PAA ofrece caminos de curiosidad | PAA: Módulo avanzado autoelegido O continuación de *Leer para Encender* si el alumno todavía está en proceso de aceleración |

**Cómo funciona en la práctica:** El Maestro Creador arranca el día mirando el **tablero de la PAA** — un panel que le muestra en tiempo real el progreso de cada alumno, las áreas donde hay confusión compartida, los alumnos que están atascados, y los que avanzan más rápido de lo esperado. Con esa información, diseña la Sesión Socrática de las 7:45: si el algoritmo detectó que 8 de 25 alumnos no entendieron fracciones, el Maestro no repite la explicación del libro — arma una actividad grupal que ataca la confusión desde otro ángulo, usando preguntas, problemas reales, y la interacción entre los alumnos que sí entendieron y los que no. La IA maneja el **QUÉ** (entrega de contenido). El Maestro maneja el **POR QUÉ** (significado, curiosidad, conexión humana).

#### 4.6.3 La Tarde (10:30-17:00/18:00) — "Creación Viva"

A las 10:30, la pantalla se apaga y las manos se encienden. La tarde es el espacio de los talleres — donde las Siete Capacidades dejan de ser conceptos y se convierten en experiencias. Cada alumno participa en **3-4 talleres simultáneos** por rotación, con rotaciones de **6-8 semanas**. A lo largo de los 12 años de escolaridad, cada alumno pasa por **todos los talleres al menos una vez**.

**TABLA 12: Los 24+ Talleres de Creación Viva — Mapeados a las Siete Capacidades**

| Capacidad | Talleres | Duración por Rotación | Edades |
|---|---|---|---|
| **CREAR** | Artes visuales (pintura, escultura, fotografía) · Composición musical · Escritura creativa · Diseño de juegos · Diseño de producto · Moda y textil | 6-8 semanas | Todas |
| **CUIDAR** | Primeros auxilios y RCP · Nutrición y cocina · Laboratorio de inteligencia emocional · Restauración ecológica · Cuidado de personas mayores y niños | 6-8 semanas | Todas (adaptado por edad) |
| **PENSAR** | Filosofía y debate · Laboratorio de datos y estadística · Pensamiento científico (método experimental) · Simulación financiera y económica · Pensamiento sistémico | 6-8 semanas | 10+ |
| **COMUNICAR** | Oratoria y debate público · Periodismo y medios · Cine y producción de video · Estudio de podcast · Teatro en inglés | 6-8 semanas | Todas |
| **CONSTRUIR** | Carpintería · Electrónica y robótica · Impresión 3D y fabricación digital · Laboratorio de código · Electricidad y plomería básica · Huerta y agricultura urbana | 6-8 semanas | Todas (adaptado por edad) |
| **COLABORAR** | Gestión de proyectos comunitarios · Resolución de conflictos y mediación · Laboratorio de liderazgo · Producción y organización de eventos | 6-8 semanas | 12+ |
| **CONOCER** | Astronomía y exploración cósmica · Saberes originarios y etnobotánica · Desarrollo personal y autoconocimiento · Historia oral y memoria comunitaria | 6-8 semanas | Todas |

**La rotación funciona así:** En cualquier momento dado, cada alumno está en 3-4 talleres que rotan cada 6-8 semanas. Algunos talleres son **obligatorios de base** — primeros auxilios, cocina y nutrición, alfabetización financiera, laboratorio de código — porque hay cosas que todo ser humano necesita saber independientemente de sus intereses. El resto es **electivo por interés**: el alumno elige, prueba, descubre qué le apasiona y qué no. A los 18 años, cada egresado pasó por un mínimo de 24 experiencias de taller — y tiene al menos tres o cuatro áreas donde desarrolló profundidad real.

Y en cada taller — en cada uno sin excepción — **se lee.** En carpintería se leen planos, especificaciones de materiales, manuales de seguridad. En teatro se leen guiones, biografías de dramaturgos, críticas de obras. En mediación se leen estudios de caso, actas de mediación, propuestas de resolución. En huerta se leen tablas de siembra, informes de suelo, investigaciones de PLANISV. La lectura no es el taller de las 8:15 — es el oxígeno de las 14 horas. "Leer para Encender" no termina cuando termina el bloque matutino. Atraviesa todo.

#### 4.6.4 Sin Tarea: Todo Sucede Dentro de la Jornada Escolar

PLANEDU elimina la tarea domiciliaria. Completamente. Sin excepciones.

¿Por qué? Tres razones:

**1. La repetición espaciada lo resuelve.** El argumento clásico a favor de la tarea es que refuerza lo aprendido. Pero la PAA ya maneja eso con algoritmos de repetición espaciada que son más efectivos que cualquier ejercitario impreso. Cada mañana, la PAA le presenta al alumno exactamente lo que necesita repasar, en el momento óptimo para la retención. No necesitás que el chico se siente a las 9 de la noche a hacer ejercicios repetitivos de un cuadernillo — la ciencia cognitiva ya resolvió ese problema.

**2. La tarea es inequitativa.** Un chico con casa propia, escritorio, luz, internet, y padres disponibles hace la tarea en condiciones radicalmente distintas a un chico que vive en un monoambiente con cinco hermanos, sin internet, con padres que trabajan doce horas. La tarea premia el privilegio, no el esfuerzo. Reproduce exactamente la desigualdad que la escuela debería reducir.

**3. La tarea roba infancia.** Después de 8 horas de jornada escolar intensiva (3 de Dominio Adaptativo + 5 de Creación Viva), un chico necesita jugar, descansar, estar con su familia, aburrirse creativamente, mirar el cielo. La infancia y la adolescencia no son una sala de espera para la vida adulta — son la vida. PLANEDU no les roba ni un minuto más de lo necesario.

Todo el aprendizaje, toda la práctica, toda la exploración, toda la creación — suceden dentro de la jornada escolar. Cuando el alumno sale de la Escuela del Futuro a las 16:00 o 17:00, sale libre. Si quiere volver para la Escuela Abierta (17:00-21:00), vuelve porque quiere — no porque debe.

#### 4.6.5 Un Día en la Vida

Los planes educativos suelen ser abstractos. Tablas, porcentajes, siglas. Acá hay dos días concretos — uno de Matías (9 años, 4to grado equivalente) y otro de Valentina (16 años, 5to año equivalente) — para que se vea cómo se siente vivir en una Escuela del Futuro.

**Un día en la vida de Matías (9 años)**

| Horario | Actividad |
|---|---|
| **7:00-10:00** | **Bloque Matutino:** PAA Adaptativa — Matías empezó primer grado leyendo a nivel de 5 años (entró al programa "Leer para Encender"). Hoy, dos años después, lee a nivel de 9 años. Su bloque matutino: 30 min de lectoescritura adaptativa (ya trabaja comprensión inferencial), 45 min de Sesión Socrática con su Maestra (hoy: exploración de por qué el agua del arroyo del barrio está contaminada — conecta con ciencia, ecología y ética), 30 min de numeración adaptativa, 15 min de inglés inmersivo (una canción + un cuento corto) |
| **10:00-10:30** | **Recreo** — Matías juega al fútbol en el patio de la EdF. Come una fruta del programa de meriendas. |
| **10:30-12:30** | **Taller: Carpintería** — Esta rotación: construyendo una caja de herramientas. Matías lee las especificaciones del proyecto (lectura integrada), mide madera con regla y escuadra (matemática aplicada), lija, clava, arma. La caja es suya cuando termina. |
| **12:30-13:30** | **Almuerzo** — Cocinado por el grupo de alumnos del taller de CUIDAR (nutrición y cocina). Matías comió milanesas de lentejas que sus compañeros prepararon. No le gustaron mucho. Pero aprendió que se puede cocinar sin carne y que no está mal. |
| **13:30-15:00** | **Proyecto: Documentar la historia del barrio** — Matías y su grupo están entrevistando a vecinos del barrio y armando un podcast. Hoy entrevistaron a Don Roberto, que tiene 82 años y les contó cómo era el barrio cuando no había asfalto. Matías hizo las preguntas (comunicación). Su compañera Lucía grabó el audio (tecnología). Juntos van a editar el episodio la semana que viene. |
| **15:00-16:00** | **Taller: Primeros Auxilios** — Rotación obligatoria. Matías aprendió RCP básico con un muñeco de práctica. Le pareció difícil pero importante. Leyó el protocolo paso a paso en una lámina (lectura integrada). |
| **16:00-16:30** | **Reflexión + Portfolio** — Matías abre su Portfolio Ciudadano en la PAA y sube una foto de su caja de herramientas en progreso. Escribe dos oraciones sobre lo que aprendió hoy. Su Maestra le deja un comentario: "Esa caja va a durar más que cualquier examen de matemáticas." |

**Un día en la vida de Valentina (16 años)**

| Horario | Actividad |
|---|---|
| **7:00-10:00** | **Bloque Matutino:** PAA Adaptativa — Valentina está en un camino avanzado de cálculo vectorial (eligió profundizar en matemática aplicada para su emprendimiento de filtros de agua). 45 min de PAA adaptativa. 45 min de Sesión Socrática: seminario con su Maestro y 11 compañeros sobre el problema del acceso al agua potable en comunidades rurales — datos, ética, ingeniería, política (pensamiento sistémico real). 30 min de módulo de alfabetización post-laboral: hoy, cómo funciona un fideicomiso de propósito perpetuo y por qué importa para el futuro del trabajo. |
| **10:00-10:30** | **Recreo** — Valentina toma mate con sus compañeras y revisan el guion de la nota que van a publicar en el medio de la EdF. |
| **10:30-12:30** | **Taller: Periodismo y Producción de Medios** — Valentina está en el equipo editorial de la revista digital de la Escuela del Futuro. Hoy: edición final de un artículo investigativo sobre la calidad del agua del Río Negro. Lee papers científicos como fuente (lectura integrada avanzada). Escribe, corrige, debate encuadres con su editora (una compañera de 17). |
| **12:30-13:30** | **Almuerzo** — Valentina almuerza en el comedor de la EdF. Hoy cocina el grupo de 14-16 del taller de nutrición. |
| **13:30-15:00** | **Bloque de Proyecto: Investigación de calidad del agua del Río Negro** — Valentina y su equipo analizan muestras de agua que recolectaron la semana pasada. Usan el kit de análisis del laboratorio de la EdF. Comparan resultados con los estándares del Código Alimentario Argentino (lectura técnica). Documentan hallazgos para su Portfolio Capstone. |
| **15:00-16:30** | **Bloque de Emprendimiento: Empresa de filtros de agua** — Valentina cofundó un Emprendimiento Educativo que diseña y produce filtros de agua de bajo costo con materiales reciclados. Hoy: reunión con su mentora de PLANREP (una ingeniera del Centro de la Vida local) para revisar el prototipo v3. Revisan costos, prueban eficiencia, planifican la presentación para la Feria de la Vida del mes que viene. Los filtros se venden a precio de costo a familias de la zona. Las ganancias se reinvierten en materiales. |
| **16:30-17:00** | **Reflexión + Portfolio** — Valentina actualiza su Portfolio Ciudadano: sube el resultado del análisis de agua, una foto del prototipo v3, y una reflexión de medio párrafo sobre qué aprendió hoy. Su Portfolio ya tiene 4 años de trabajo acumulado. |
| **17:00-21:00** | **Escuela Abierta (opcional)** — Valentina se queda hasta las 19:00: usa el makerspace para imprimir una pieza de repuesto del filtro en la impresora 3D. A las 18:00 participa del club de inglés conversacional (practica una presentación en inglés para un concurso internacional de emprendimiento juvenil). A las 18:30 su mamá llega al círculo de "Leer para Encender Familiar" — están leyendo *Cuentos de los dos lados* de Heker. |

Dos vidas. Dos edades. Un mismo sistema que los trata como seres humanos con potencia, no como recipientes vacíos que llenar.

#### 4.6.6 El Maestro Creador en el Modelo 3+5

El modelo 3+5 no degrada al docente — lo **eleva**. En el sistema actual, el docente dedica la mayor parte de su energía a la tarea más baja de su profesión: transmitir información que un libro (o una IA) podría transmitir igual o mejor. Es como pedirle a un cirujano que pase el día esterilizando instrumentos. Puede hacerlo — pero es un desperdicio de todo lo que sabe.

En el modelo 3+5, el Maestro Creador opera en dos modos:

**Por la mañana: Facilitador adaptativo y coach socrático.**
- Monitorea el tablero de la PAA — identifica alumnos atascados, patrones de confusión compartida, oportunidades de profundización.
- Lidera las Sesiones Socráticas — no repite lo que la PAA enseñó, sino que lo cuestiona, lo conecta, lo problematiza. Hace las preguntas que ningún algoritmo sabe hacer: "¿Y vos qué pensás?" "¿Por qué te parece que eso importa?" "¿Qué pasaría si fuera al revés?"
- Brinda mentoría personalizada — se sienta al lado del alumno que está trabado y lo acompaña. No con la respuesta, sino con la presencia.
- Este es trabajo de **mayor complejidad** que dar una clase expositiva. Requiere escucha, adaptación en tiempo real, conocimiento profundo de cada alumno, y capacidad de improvisación pedagógica. Es el docente como artista, no como repetidor.

**Por la tarde: Líder de taller en su área de expertise y pasión.**
- Cada Maestro Creador tiene un área de taller donde brilla — carpintería, música, periodismo, robótica, cocina, teatro, código, huerta. La parte de la enseñanza que lo hizo elegir la profesión.
- Acá el Maestro no monitorea una pantalla. Trabaja con las manos junto a los alumnos. Demuestra. Corrige. Comparte trucos del oficio. Se ríe. Se frustra cuando algo no sale. Modela lo que significa ser un adulto que crea y que disfruta creando.
- Los talleres son el espacio donde la relación docente-alumno se profundiza — porque no hay nada que genere más confianza que hacer algo juntos.

El modelo 3+5 es un **upgrade** para el docente. Mejor pago, más respetado, más autónomo, haciendo el trabajo que eligió hacer. El docente que hoy llega a casa agotado de repetir lo mismo seis veces a seis grupos distintos, en el modelo 3+5 llega a casa habiendo acompañado descubrimientos a la mañana y habiendo construido algo hermoso con sus alumnos a la tarde. Esa es la diferencia entre sobrevivir y encenderse.

### 4.7 Emprendimientos Estudiantiles: Crear Valor desde la Escuela

> *"Si un chico de 15 años puede gestionar una empresa de filtros de agua que le resuelve un problema real a su comunidad — ¿qué estamos haciendo enseñándole a memorizar la clasificación de los triángulos?"*

#### 4.7.1 Edades 6-13: Empresas Simuladas + Portfolios de Proyectos

La capacidad de crear valor no aparece a los 18 años. Se construye desde los 6 — si el sistema la estimula en vez de apagarla.

**"Mi Primer Proyecto" (6-9 años):** Experiencias de emprendimiento a escala infantil que enseñan los fundamentos sin la presión del mercado real. El puesto de limonada en la feria de la EdF — con cartel, precios, cálculo de costos, y la experiencia de venderle algo a un adulto que te paga con monedas. La tienda del aula — inventario, precios, "ventas", "ganancias" en moneda simulada. La feria de artesanías — cada chico produce algo en el taller de CREAR, le pone precio, lo presenta, lo vende. La experiencia es el producto, no la ganancia.

**"Empresa Joven" (10-13 años):** Un escalón más arriba. Los proyectos son grupales, duran un semestre, y simulan todas las funciones de un emprendimiento real:
- **Servicio de comida:** el grupo diseña un menú, calcula costos, produce la comida en el taller de nutrición, y la vende en el comedor de la EdF a precio real. Moneda simulada pero contabilidad real.
- **Producción de medios:** una productora juvenil que ofrece servicios de video, podcast y diseño gráfico a otras áreas de la EdF. Clientes reales (los talleres que necesitan material), presupuestos reales, plazos reales.
- **Consultoría de barrio:** el grupo identifica un problema del barrio (iluminación deficiente, basura acumulada, espacio público abandonado), investiga soluciones, y presenta una propuesta al municipio o a la junta vecinal.
- Cada empresa mantiene estados financieros simples, hace marketing, documenta su proceso, y presenta resultados al final del semestre ante un jurado de pares y Maestros.

Todo documentado en el Portfolio Ciudadano. Cada empresa requiere **leer y escribir** — planes de negocio, propuestas, registros financieros, informes. "Leer para Encender" en acción: la lectura no como obligación abstracta sino como herramienta para hacer algo que importa.

#### 4.7.2 Edades 14+: Emprendimientos Reales vía Centros de la Vida PLANREP

A partir de los 14 años, los emprendimientos dejan de ser simulados. Son reales. Con clientes reales, ingresos reales, impacto real. Y se conectan con la infraestructura de PLANREP — porque la red de Centros de la Vida que PLANREP despliega en todo el país es el ecosistema natural para que los emprendimientos estudiantiles nazcan, crezcan y aprendan.

**TABLA 13: Tipos de Emprendimientos Estudiantiles**

| Tipo | Ejemplos | Capacidades Principales |
|---|---|---|
| **Producto** | Filtros de agua, muebles, cerámicas artesanales, alimentos procesados, indumentaria | CREAR + CONSTRUIR |
| **Servicio** | Tutoría académica, medios comunitarios, producción de eventos, cuidado de personas, diseño gráfico | CUIDAR + COMUNICAR |
| **Tecnología** | Apps para problemas locales, sitios web para comercios del barrio, análisis de datos para organizaciones sociales | PENSAR + CREAR |
| **Ambiental** | Compostaje barrial, huerta urbana, reciclaje especializado, restauración de espacios verdes | CUIDAR + CONOCER |

**Marco legal:** PLANEDU propone la creación de la figura de **"Micro-Emprendimiento Educativo"** — un estatus simplificado que permite a los emprendimientos estudiantiles operar legalmente sin la carga burocrática y fiscal de una empresa convencional. Facturación simplificada. Exención impositiva hasta un umbral. Protección legal del menor. Supervisión del Maestro Creador como tutor legal del emprendimiento.

**Ingresos:** Los estudiantes **conservan las ganancias** de sus emprendimientos. La Escuela del Futuro provee la infraestructura — espacio, equipamiento, materiales a costo, acceso a mentores — pero no se queda con un porcentaje. El emprendimiento es del alumno. La escuela es la plataforma que lo hace posible.

**Integración con PLANREP:**

**TABLA 14: Cómo la Infraestructura PLANREP Potencia los Emprendimientos Estudiantiles**

| Infraestructura PLANREP | Cómo la Usan los Emprendimientos Estudiantiles |
|---|---|
| **Centros de la Vida** (120 en todo el país) | Espacio de taller ampliado, equipamiento profesional, materiales a costo, matching con mentores adultos que tienen experiencia en el rubro |
| **Maestros de Oficio** | Talleres especializados para equipos emprendedores. Guía de estándares de calidad profesional. El carpintero que lleva 30 años en el oficio le enseña al equipo de muebles cómo hacer una unión que no se afloja |
| **PLANREP-Móvil** | Llevan oportunidades de emprendimiento a Escuelas del Futuro rurales que no tienen un Centro de la Vida cerca. Furgón equipado con herramientas, materiales, y un Maestro de Oficio itinerante |
| **Plataforma de Marketplace** | Los emprendimientos estudiantiles se listan junto a los emprendimientos adultos de PLANREP, identificados con la etiqueta "Emprendimiento Educativo". Visibilidad real. Clientes reales. Dignidad real |
| **Ferias de la Vida** | Los emprendimientos estudiantiles participan en las ferias regionales y nacionales de PLANREP. Los mejores se exhiben, se premian, y se conectan con oportunidades de escalamiento |

#### 4.7.3 La Conexión con la Lectura

Y acá cerramos el círculo — porque los emprendimientos estudiantiles son la evidencia más poderosa de que "Leer para Encender" funcionó.

Un chico que a los 10 años no podía leer un párrafo completo, que pasó por el Motor de Aceleración Lectora, que leyó planos en carpintería, guiones en teatro, protocolos en primeros auxilios — ese chico, a los 15, está escribiendo un plan de negocio para su empresa de compostaje barrial. Está leyendo contratos con el municipio. Está redactando propuestas para presentar en la Feria de la Vida. Está haciendo algo que cinco años antes habría sido imposible — no porque le faltara inteligencia, sino porque le faltaba la herramienta más básica: saber leer de verdad.

Los emprendimientos son la motivación de lectura más potente que existe para los alumnos que resisten la instrucción tradicional. No leés porque la maestra te lo pide. No leés para aprobar un examen. Leés porque **necesitás** leer para hacer funcionar tu emprendimiento. Necesitás leer la especificación técnica del filtro de agua que estás construyendo. Necesitás leer el contrato con tu primer cliente. Necesitás leer el informe financiero de tu empresa para saber si estás ganando o perdiendo plata. La lectura deja de ser una obligación escolar y se convierte en una herramienta de poder — tu poder de crear, de producir, de transformar tu realidad.

Ese es el objetivo final de "Leer para Encender": no producir lectores que leen por obligación, sino seres humanos que leen porque descubrieron que leer es la llave que abre todas las puertas. Y los emprendimientos estudiantiles son la puerta más grande que un adolescente puede abrir.

> *"El chico que no sabía leer a los 10 escribe planes de negocio a los 15. Eso no es un milagro — es un sistema que funciona."*

---

## SECCIÓN 5: EDUCAR PARA TRES FUTUROS

> *"Un plan educativo que solo prepara para el presente es un plan que condena al futuro. PLANEDU prepara para tres futuros — porque no sabemos cuál va a llegar, pero sabemos que podemos diseñarlos todos."*

Las secciones anteriores definieron **qué** enseña PLANEDU (las Siete Capacidades), **cómo** lo enseña (Aprendizaje por Dominio, AI como Co-Tutor), y **cómo** lo evalúa (Creación como Evaluación, el Portfolio). Pero hay una pregunta que el plan todavía no respondió — y es la pregunta que determina si todo lo anterior tiene sentido o es otra fantasía bienintencionada: **¿para qué mundo estamos preparando a estos alumnos?**

Si la respuesta es "el mercado laboral de 2026", estamos repitiendo exactamente el error que diagnosticamos en la Sección 1. Estamos diseñando la educación para un mundo que va a dejar de existir antes de que los egresados lo habiten. El mundo está cambiando más rápido que cualquier sistema educativo en la historia haya tenido que manejar — y la velocidad se acelera. La inteligencia artificial, la robótica, la automatización, la biotecnología y la transición energética van a transformar no solo qué trabajos existen sino qué significa *trabajar*. Un plan educativo que ignore esa transformación — o que la mencione en el preámbulo y después diseñe un currículo para el presente — es un plan cobarde.

PLANEDU no es cobarde. PLANEDU prepara para tres futuros simultáneamente.

### 5.1 Los Tres Horizontes: El Mapa de la Transición

Russell Ackoff insistía en que planificar no es predecir — es diseñar. No necesitamos saber exactamente cómo va a ser el futuro para prepararnos. Necesitamos identificar los escenarios más probables, construir las capacidades que sirvan en todos ellos, y diseñar los mecanismos para adaptarnos cuando la realidad — como siempre — se desvíe de nuestras proyecciones. PLANEDU organiza su horizonte temporal en tres fases, cada una con su premisa, su estrategia educativa, y su conexión con PLANREP — porque educación y trabajo son dos caras de la misma moneda.

**TABLA 8b: Los Tres Horizontes de PLANEDU — Educar para la Transición**

| Horizonte | Período | Premisa | Qué hace PLANEDU | Qué hace PLANREP |
|---|---|---|---|---|
| **H1: El Escudo** | 2026-2035 | El empleo humano sigue siendo central, pero hay que preparar la transición | Siete Capacidades + KPIs de inserción laboral Y contributiva + alfabetización post-laboral como módulo | Ocho Ramas + Centros de la Vida + Artesano Aumentado |
| **H2: La Transición** | 2035-2045 | La automatización penetra incluso los trabajos "humanos". El empleo deja de ser el mecanismo principal de distribución de riqueza | Portfolio de contribución reemplaza al CV. Residencias de Contribución complementan pasantías. Alumnos participan en Paneles Ciudadanos reales | Centros de la Vida → Nodos de Contribución. DNP piloto activo. Economía de la Contribución opera |
| **H3: La Abundancia** | 2045+ | El trabajo es elección, no necesidad. La automatización sostiene la producción material | Educación forma para "¿Quién querés ser cuando no necesitás trabajar para vivir?" | Fideicomisos sostienen DNP universal. Sociedad organizada alrededor de contribución y sentido |

**H1: El Escudo (2026-2035)** — En este horizonte, el empleo sigue siendo la forma principal en que las personas participan de la economía y obtienen ingresos. Pero las grietas ya son visibles: la automatización avanza, los trabajos rutinarios desaparecen, y la promesa de "estudiar para conseguir un buen trabajo" se vuelve cada vez más frágil. PLANEDU en H1 hace dos cosas simultáneas: prepara a los alumnos para el mundo laboral que todavía existe — con capacidades reales, no con títulos vacíos — y al mismo tiempo introduce la *alfabetización post-laboral* como módulo dentro de CONOCER. Los alumnos aprenden qué son los fideicomisos de propósito perpetuo, cómo funciona el Dividendo Nacional de Productividad, qué significa la economía de la contribución. No porque lo necesiten mañana — porque lo van a necesitar en veinte años, y veinte años pasan rápido.

**H2: La Transición (2035-2045)** — Acá la cosa cambia. La automatización ya no se limita a los trabajos manuales repetitivos — penetra la contabilidad, el análisis de datos, el diagnóstico médico básico, la redacción estándar, la atención al cliente. El empleo sigue existiendo pero deja de ser el mecanismo central de distribución de riqueza. PLANEDU en H2 evoluciona: el portfolio de creaciones se transforma en un *portfolio de contribución* — no solo qué sabés hacer, sino qué aportaste a tu comunidad, qué problemas resolviste, qué creaste que otros necesitaban. Las pasantías se complementan con *Residencias de Contribución* — períodos donde los alumnos participan en proyectos reales de impacto comunitario, no para un empleador sino para un propósito. Y los alumnos empiezan a participar en Paneles Ciudadanos reales — porque la deliberación democrática sobre cómo se distribuyen los beneficios de la automatización es una de las capacidades más críticas de esta fase.

**H3: La Abundancia (2045+)** — El horizonte más lejano y más transformador. Si la automatización y la inteligencia artificial alcanzan su potencial — y la evidencia sugiere que lo van a hacer, la pregunta es cuándo, no si — la producción material de lo que una sociedad necesita puede sostenerse con una fracción del trabajo humano actual. El trabajo deja de ser necesidad y se convierte en elección. La pregunta educativa central ya no es "¿para qué trabajo te preparamos?" sino "**¿quién querés ser cuando no necesitás trabajar para vivir?**" — y esa pregunta es la más profunda que un sistema educativo puede hacerle a un ser humano. PLANEDU en H3 forma personas capaces de diseñar vidas con sentido, de crear por el placer de crear, de cuidar por la satisfacción de cuidar, de contribuir porque contribuir es lo que hace que una vida valga la pena.

### 5.2 Por Qué las Siete Capacidades Son Resilientes en los Tres Horizontes

Esto no es casualidad — es diseño. Las Siete Capacidades no entrenan para un trabajo específico. Entrenan capacidades humanas que se transfieren a **cualquier** contexto:

- Una persona que sabe **Crear** puede crear un producto para vender (H1), un proyecto comunitario que resuelve un problema (H2), o una obra de arte que le da sentido a su vida (H3).
- Una persona que sabe **Cuidar** puede trabajar como profesional de salud (H1), operar un Centro de la Vida como nodo de contribución (H2), o dedicar su vida a cuidar personas y ecosistemas porque eso la realiza (H3).
- Una persona que sabe **Pensar** puede resolver problemas complejos para un empleador (H1), deliberar en un Panel Ciudadano sobre política de automatización (H2), o investigar por el puro placer de entender el universo (H3).
- Una persona que sabe **Comunicar** puede liderar equipos (H1), facilitar diálogos ciudadanos (H2), o escribir el libro que siempre quiso escribir (H3).
- Una persona que sabe **Construir** puede fabricar cosas que el mercado necesita (H1), diseñar infraestructura comunitaria (H2), o construir la casa de sus sueños con sus propias manos (H3).
- Una persona que sabe **Colaborar** puede trabajar en equipo (H1), organizar redes de contribución (H2), o co-crear proyectos por el gozo de hacer cosas juntos (H3).
- Una persona que se **Conoce** puede elegir una carrera que la haga feliz (H1), definir su contribución desde la autenticidad (H2), o responder a la pregunta más difícil de todas — *¿quién soy cuando nadie me necesita?* — con claridad y sin crisis (H3).

Las Siete Capacidades son a prueba de futuros. Por eso están en el centro de PLANEDU — no porque suenen bien en un documento, sino porque funcionan en cualquier mundo que venga.

### 5.3 Conceptos Post-Laborales: Lo Que los Alumnos Necesitan Entender

PLANEDU no puede esperar a que el futuro llegue para enseñar sus conceptos. Tres ideas fundamentales — desarrolladas en profundidad por PLANREP — se introducen en PLANEDU como parte de la Capacidad CONOCER:

**Fideicomisos de Propósito Perpetuo:** Infraestructura productiva — fábricas automatizadas, plantas de energía, redes logísticas — que no pertenece a ningún individuo sino a un fideicomiso cuyo propósito es generar retornos para la sociedad a perpetuidad. No es estatización — es un mecanismo donde la propiedad tiene un *propósito*, no un dueño que la puede liquidar. Los alumnos necesitan entender este concepto porque van a vivir en una economía donde cada vez más producción la sostiene este tipo de estructura.

**Dividendo Nacional de Productividad (DNP):** Tu parte de la productividad colectiva. Si la automatización produce riqueza que no requiere trabajo humano — ¿de quién es esa riqueza? El DNP responde: es de todos. Un ingreso universal financiado no por impuestos redistributivos sino por los retornos de la infraestructura productiva automatizada. No es una dádiva — es un dividendo. Como el que recibe un accionista, pero el accionista es cada ciudadano.

**Economía de la Contribución:** Valor más allá del mercado. Hoy medimos el valor de una persona por lo que produce en el mercado — su salario. Pero cuidar a un padre enfermo, criar a un hijo, restaurar un ecosistema, organizar un barrio, crear una obra de arte que emociona — todo eso tiene valor enorme y el mercado lo ignora. La Economía de la Contribución es el marco para reconocer, medir y sostener ese valor. Los alumnos no solo necesitan entenderla — necesitan practicarla desde la escuela.

### 5.4 La Primera Mejor Alternativa: Un Plan Que Sabe Que No Sabe

Estos tres horizontes son nuestra mejor hipótesis sobre cómo se va a desplegar el futuro. El timing exacto y la forma de cada transición van a ser diferentes de lo que proyectamos acá. H2 puede llegar en 2032 en algunos sectores y en 2050 en otros. H3 puede ser una realidad parcial antes de lo que imaginamos — o puede tardar más. No importa. Lo que importa es que PLANEDU no apuesta a un solo futuro.

Y esa es la diferencia más profunda entre PLANEDU y cualquier plan educativo que la Argentina tuvo antes. Los planes anteriores asumían un mundo estable — educamos para el mercado laboral que existe, y listo. PLANEDU asume un mundo en transición — y construye no solo las capacidades para cada horizonte sino el **mecanismo para adaptarse**: los Paneles Ciudadanos deliberan sobre qué priorizar en cada fase, la ANCE evalúa si las capacidades que estamos enseñando siguen siendo relevantes, el Tablero publica los datos para que la sociedad pueda opinar, y el sistema evoluciona.

Un plan que no cambia no es un plan — es una plegaria. Y la Argentina ya rezó demasiado. PLANEDU elige la ingeniería sobre la fe: diseñar, medir, adaptar, mejorar. Ackoff lo llamaba *Diseño Idealizado* — no porque el diseño sea perfecto, sino porque el proceso de diseñar nunca termina. El plan perfecto no existe. El plan que aprende — ese sí.

---

## SECCIÓN 6: LOS CINCO PILARES DE PLANEDU

### Pilar I: Maestros Creadores — La Revolución Docente

Ningún sistema educativo es mejor que sus docentes. Todo lo demás es secundario.

**A. La Cohorte Fundacional: Los Mejores que Ya Están**

El "tercio superior" como requisito de ingreso aplica a las nuevas generaciones. Pero la transformación no puede esperar 5 años a que se formen nuevos docentes. La Argentina tiene ~900.000 docentes en el sistema. En esa masa hay miles de Marcos — docentes excelentes atrapados en un sistema que no los reconoce. PLANEDU identifica al **top 1-3%** de los docentes existentes (~9.000-27.000 personas) a través de un proceso de selección que combina evaluación de práctica en aula, portfolio profesional, y recomendación de pares y directivos.

Los primeros 2.000-5.000 seleccionados ingresan a una **Residencia de Transformación** de 12 meses: formación intensiva en las Siete Capacidades, tecnología educativa, mentoría, liderazgo pedagógico — mientras mantienen su salario y reciben el nuevo salario PLANEDU desde el primer día. Estos son los Maestros Creadores fundacionales que abren las primeras 50 Escuelas del Futuro.

Para las **nuevas generaciones**: la carrera de Maestro Creador dura 5 años en Institutos Superiores de Formación Docente reformados (ver Sección 7.2) con requisito de ingreso del tercio superior de cada cohorte. La atracción se garantiza con el nuevo salario y prestigio.

**B. Remuneración: Escalonamiento Realista**

La revolución salarial es progresiva — no se multiplica por tres el salario de 900.000 personas de un día para el otro:

**TABLA 9: Plan de Escalamiento Salarial**

| Fase | Docentes con Salario PLANEDU | Salario Objetivo | Costo Incremental/Año | Financiamiento |
|---|---|---|---|---|
| 2027-2029 (tranche-2 entrada) | ~5.000 (en 50 Escuelas del Futuro) | USD 1.200-2.500/mes | ~USD 200M | Reasignaciones aprobadas y convenios firmados |
| 2030-2033 (tranche-3) | ~25.000 (en 200 EdF + formadores) | USD 1.200-2.500/mes | ~USD 800M | Presupuesto aprobado. Desde 2032, F06 solo si existe un giro verificado |
| 2034-2038 (tranche-3 maduración) | ~100.000 (en 500 EdF + irradiación) | USD 1.200-2.500/mes | ~USD 3.000M | Incremento presupuestario (6% PBI) |
| Desde 2039 (régimen) | ~500.000 (sistema completo) | USD 1.200-3.500/mes | ~USD 8.000M | 7% del PBI en educación |

**C. Carrera con Mérito Real:**
1. **Maestro Creador** (nivel inicial)
2. **Maestro Senior** (5 años + evaluación de impacto)
3. **Maestro Formador** (forma a otros docentes, estatus de director)
4. **Maestro Referente Nacional** (top 100, investiga, representa internacionalmente)

### Pilar II: PAA 2.0 — Socrática + Adaptativa: La Plataforma que Enciende

La IA no reemplaza al docente — lo libera. Y la PAA 2.0 es mucho más que un tutor: es el sistema nervioso digital de todo el Modelo 3+5.

**De Socrática a Socrática + Adaptativa:**

La visión original de la PAA — una AI socrática que pregunta más de lo que responde — sigue siendo el corazón filosófico de la plataforma. Pero la evidencia de Alpha School y otras implementaciones de AI educativa demostró que la metodología socrática sola es insuficiente para el dominio de habilidades fundacionales (lectura, matemáticas, adquisición de idiomas). Estas habilidades requieren práctica adaptativa con repetición espaciada, retroalimentación inmediata y calibración individualizada de dificultad. La PAA 2.0 es AMBAS cosas: Socrática para la comprensión profunda (el POR QUÉ), Adaptativa para el dominio fundacional (el QUÉ). La IA socrática le pregunta al alumno "¿por qué creés que es X?" y lo guía hacia el descubrimiento. El motor adaptativo le presenta la práctica exacta que necesita, en el momento exacto, con el nivel de dificultad calibrado a su progreso real. Juntas, producen algo que ninguna de las dos logra sola: aprendizaje profundo Y dominio sólido.

**El "Dash Argentino" — Motor de Orquestación de Aprendizaje Open-Source:**

El Dash Argentino es el cerebro operativo de la PAA 2.0 — un motor de orquestación que conecta todas las piezas del Modelo 3+5 en una experiencia integrada para cada alumno, cada docente y cada familia:

- **Ruta de aprendizaje individualizada:** Generación de caminos de aprendizaje basados en evaluación diagnóstica + datos de desempeño continuo. Cada alumno tiene un mapa de competencias vivo que se actualiza en tiempo real.
- **Motor de repetición espaciada:** Sistema Leitner adaptado con optimización por IA para vocabulario, operaciones matemáticas, gramática, conceptos científicos. La ciencia cognitiva aplicada al aula: la información se repasa justo antes de que se olvide.
- **Detección de brechas en tiempo real:** Identifica prerrequisitos faltantes y redirige al alumno para llenarlos antes de avanzar. No más alumnos "arrastrando" lagunas de años anteriores sin que nadie se entere.
- **Integración con "Leer para Encender":** Módulo de aceleración lectora para alumnos por debajo del umbral (ver Sección 4.5). Lectura como prioridad absoluta — sin lectura, nada del resto funciona.
- **Motor de programación de talleres:** Recomienda rotaciones de talleres basadas en intereses del alumno, brechas de capacidades y optimización de grupos de pares. El alumno explora todas las Siete Capacidades, con énfasis progresivo en sus fortalezas naturales.
- **Tablero docente:** Visibilidad en tiempo real del progreso de cada alumno, con alertas para estudiantes estancados o desenganchados. El Maestro Creador no necesita adivinar — la PAA le dice exactamente quién necesita atención y por qué.
- **Tracking de portfolio:** Documentación automática de hitos de dominio y proyectos completados. El portfolio se construye orgánicamente a medida que el alumno avanza — no como una tarea burocrática adicional.
- **Tracking de emprendimientos:** Para alumnos de 14+ años, seguimiento de micro-emprendimientos reales: plan de negocio, hitos, mentoría, impacto. Integración con el fondo semilla y la red de Maestros de Oficio de PLANREP.
- **Arquitectura offline-first:** Funcionalidad completa sin internet; sincronización cuando se conecta. Crítico para la Argentina rural (ver Sección 7.4). No hay excusa para que un alumno de Formosa tenga menos acceso que uno de Palermo.

**Stack Open-Source:**

| Capa | Tecnología | Modelo |
|---|---|---|
| Core del Dash Argentino | Plataforma soberana argentina | MIT/Apache, código auditable, propiedad del Estado |
| Motor de repetición espaciada | Derivado de Anki adaptado para K-12 | Open source |
| Módulos de contenido | Competencia abierta (ver Sección 13.2) | Empresas desarrollan módulos que cumplen estándares ANCE |
| Modelos de IA | Fine-tuned en español argentino (rioplatense) | Entrenados sobre currículo nacional + literatura argentina |
| Puente internacional | Khan Academy, Duolingo, etc. | Contenido transicional mientras la biblioteca PAA madura |

**Costo Realista (PAA 2.0):**

| Componente | Costo | Justificación |
|---|---|---|
| Desarrollo de PAA 2.0 (2027-2031 (tranche-2)) | USD 800M-2.000M | Scope expandido: Socrática + Adaptativa + Leer para Encender + Dash Argentino + motor de talleres + tracking de emprendimientos |
| Dispositivos (tabletas/laptops) para 12M alumnos | USD 1.000-2.000M (progresivo) | ~USD 100-150 por dispositivo a escala × 12M alumnos = desplegado en 5 años |
| Operación anual | USD 150-300M/año | Plataforma más compleja: más servidores, más soporte, actualizaciones continuas, equipo de desarrollo permanente |
| **Costo por alumno (a régimen)** | **~USD 50-120/año** | **Menos que un set de libros de texto. Más impacto que cualquier material impreso.** |

La plataforma se desarrolla como **infraestructura soberana** pero usa como puente plataformas internacionales existentes durante los primeros años. El core open-source permite que otros países hispanohablantes adapten y contribuyan. La diferencia con Conectar Igualdad (2010-2018) es filosófica: no se reparten dispositivos — se construye un ecosistema pedagógico completo donde la tecnología está al servicio del aprendizaje, no al revés.

### Pilar III: Red de 500 Escuelas del Futuro

Distribuidas en todo el país (mínimo 10 por provincia, prioridad en zonas vulnerables de ciudades existentes). Cada una: espacio rediseñado (talleres, labs, huertos, foro asambleario), horario 7:00-21:00 los 350 días, equipo de 20-40 Maestros Creadores, conexión con el mundo real (pasantías desde los 14), gobernanza participativa (Consejo Escolar con docentes, alumnos, familias, comunidad).

**Espacios del Modelo 3+5:** Cada Escuela del Futuro requiere, como mínimo: 6-8 espacios de taller especializados (carpintería, cocina, makerspace, estudio de medios, laboratorio de ciencias, estudio de arte, espacio de código, área agrícola/huerta), una sala de lectura/biblioteca con 5.000+ volúmenes físicos (curada para todos los niveles de lectura — desde libros ilustrados hasta literatura avanzada — como parte integral de *Leer para Encender*), un espacio de incubación para emprendimientos estudiantiles (edades 14+), y espacios flexibles reconfigurables para sesiones socráticas, proyectos de equipo o trabajo individual con PAA. El diseño de PLAN24CN permite estudiar si compartir conectividad, energía y espacios públicos reduciría entre 20 y 30% el costo de construcción en 24 escuelas. La proyección de base conserva el costo íntegro.

### Pilar IV: Bilingüismo Universal

Inmersión desde los 4 años (30% del tiempo en inglés). AI como entrenador de idiomas 24/7. Contenido real en inglés integrado con las Capacidades. Tercer idioma opcional: quechua, guaraní, mapuzugun, portugués. La meta de nivel B2 de inglés a los 16 años es 50% en las Escuelas del Futuro y 20% en el sistema en 2036. En 2041 asciende a 70% y 40%, respectivamente.

### Pilar V: Gobernanza Educativa Distribuida

Desarrollada en detalle en Secciones 8 y 9.

---

## SECCIÓN 7: EL SISTEMA COMPLETO — LO QUE NINGUNA REFORMA ABORDÓ

> *"Un plan que solo cubre el 60% del sistema no es un plan — es una excusa para ignorar al otro 40%."*

### 7.1 Primera Infancia (0-3): Centros de Desarrollo Temprano

PLANEDU crea una red de **Centros de Desarrollo Temprano (CDT)** — uno por cada 5.000 habitantes, integrados al sistema de salud pública:
- Personal profesionalizado (título terciario en desarrollo infantil, salario equivalente a docente inicial)
- Estimulación cognitiva, motora, emocional y social basada en evidencia neurocientífica
- Detección temprana de dificultades de aprendizaje y desarrollo
- Apoyo a familias (nutrición, crianza, vínculo)
- Integración con comedores y programas sociales existentes

**Inversión:** USD 1.000-2.000M en 5 años (construcción/adaptación) + USD 500M/año (operación). **ROI:** 13:1 según evidencia Heckman. Es la inversión con mayor retorno de todo PLANEDU.

### 7.2 Educación Superior y Formación de Maestros Creadores

PLANEDU respeta la **autonomía universitaria** (Art. 75 inc. 19 de la Constitución). No reforma universidades — pero sí transforma la formación docente:

- Los **Institutos Superiores de Formación Docente (ISFDs)** — 1.300+ en todo el país — son el punto de entrada a la carrera de Maestro Creador. La ANCE acredita los programas de formación y certifica a los egresados.
- Se crean **convenios con universidades nacionales** para que co-diseñen los programas de 5 años, aporten investigación, y reciban a los Maestros Creadores como investigadores-docentes.
- **CONEAU** certifica los programas de formación de Maestros Creadores con estándares específicos PLANEDU.
- Los primeros egresados completos del modelo (2033+ (tranche-3)) ingresan a universidades que voluntariamente adaptaron sus sistemas de admisión para aceptar portfolios además de exámenes.

### 7.3 Educación Técnica: Integración con INET

La Ley 26.058 de Educación Técnico Profesional creó el INET y un sistema de escuelas técnicas que ya hace mucho de lo que la Capacidad CONSTRUIR propone. PLANEDU no destruye esto — lo potencia:

- Las **escuelas técnicas** son candidatas prioritarias para convertirse en Escuelas del Futuro (ya tienen talleres, laboratorios, y cultura de hacer)
- Las competencias ETP se mapean directamente contra las Siete Capacidades
- El Fondo Nacional de Educación Técnica (FNET) se amplía para financiar la transición
- AMET (sindicato de docentes técnicos) es aliado natural de PLANEDU

### 7.4 Educación Rural: La Escuela Donde No Llega Nadie

La Argentina tiene ~13.000 escuelas rurales, muchas unidocentes o bidocentes, con conectividad limitada y acceso difícil. PLANEDU no las abandona:

- **Maestros Creadores Rurales**: formación específica + bono salarial del 30% + vivienda + conectividad garantizada
- **PAA en modo offline**: la plataforma funciona sin internet, se sincroniza cuando hay conexión
- **Micro-escuelas satelitales** conectadas a Escuelas del Futuro urbanas por videoconferencia
- **Programa de Intercambio**: alumnos rurales pasan un trimestre en una EdF urbana; alumnos urbanos pasan un mes en una escuela rural. Cruz polinización.
- Integración con sitios PLANISV: la escuela rural y la finca regenerativa comparten territorio y conocimiento

### 7.5 Educación Intercultural Bilingüe (EIB)

La Ley 26.206 (Art. 52-54) establece la EIB como modalidad del sistema educativo. PLANEDU la lleva de la letra a la práctica:

- Lenguas originarias (quechua, guaraní, mapuzugun, wichí, qom, mocoví) integradas como **Capacidad**, no como optativa
- Saberes ancestrales incorporados en CONOCER y CUIDAR: conocimiento del territorio, relación con el agua, medicina natural, astronomía indígena, gestión comunitaria
- **Co-diseño curricular con comunidades originarias**: el 30% de adaptación provincial del modelo 70/30 permite que comunidades indígenas diseñen contenidos locales
- Maestros Creadores bilingües (español + lengua originaria) con formación específica
- Escuelas del Futuro en comunidades originarias (mínimo 1 por pueblo con más de 5.000 personas)

### 7.6 Educación Especial: Nadie Se Queda Afuera

El Aprendizaje por Dominio es **inherentemente inclusivo**: cada alumno avanza a su ritmo, con apoyo personalizado de la AI co-tutor y del docente. PLANEDU complementa esto con:

- **Diseño Universal para el Aprendizaje (DUA)** como principio en todas las Escuelas del Futuro
- Equipos de apoyo multidisciplinarios (psicólogos, psicopedagogos, fonoaudiólogos, terapistas ocupacionales) en cada EdF
- Presupuesto adicional por alumno con necesidades especiales
- Maestros Creadores con formación en diferenciación y accesibilidad
- Cumplimiento pleno de la Convención sobre los Derechos de las Personas con Discapacidad

### 7.7 Las 49.500 Escuelas Restantes: La Estrategia de Irradiación

PLANEDU no puede transformar 50.000 escuelas de golpe. Pero sí puede crear las condiciones para que la transformación se propague:

- Cada Escuela del Futuro **mentora a 100 escuelas vecinas**: comparte prácticas, forma docentes, abre sus talleres, conecta a la PAA
- **Acceso gratuito a la PAA** para todas las escuelas del país desde el 2029 (tranche-2 entrada)
- **Adopción Gradual de las Siete Capacidades**: un pathway de 5 años para que escuelas convencionales incorporen progresivamente el modelo (empezando por 1-2 Capacidades, expandiendo cada año)
- Convergencia salarial gradual: el objetivo es que todo el sistema alcance salarios PLANEDU en 12-15 años
- **Efecto demostración**: cuando los egresados de las EdF obtengan mejores resultados, mejores empleos, y mejor calidad de vida que los egresados convencionales, la demanda de transformación vendrá de abajo — de los padres, de los alumnos, de los propios docentes

### 7.8 Comedores Escolares y Bienestar Integral

Para millones de chicos argentinos, la comida de la escuela es la comida principal del día. PLANEDU transforma los comedores de un servicio asistencial a una **herramienta pedagógica**:

- Los alumnos **cocinan** (Capacidad CONSTRUIR + CUIDAR): aprenden nutrición, preparación de alimentos, higiene
- Alimentos de **origen local y regenerativo** (integración PLANISV): el huerto escolar + red de productores locales reemplaza progresivamente la comida industrial
- Menú diseñado con criterios nutricionales basados en evidencia (no "lo más barato")
- **Equipos de bienestar** en cada EdF: psicólogo, trabajador social, nutricionista. No como lujo sino como infraestructura básica

---

## SECCIÓN 8: ARQUITECTURA INSTITUCIONAL — CÓMO SE GOBIERNA SIN QUE LA POLÍTICA LO DESTRUYA

> *"La peor amenaza para la educación argentina no es la falta de presupuesto. Es el ministro que cambia cada dos años y empieza de cero."*

### 8.1 El Problema

Desde 1983, la Argentina tuvo más de 20 ministros de Educación nacionales. Duración promedio: ~2 años. Cada uno llegó con su propia visión, su propio equipo, sus propias prioridades. Ninguno completó un ciclo. Los programas del anterior se desmantelan. Los del nuevo se lanzan sin evaluar los anteriores. El resultado es un sistema que gira sobre sí mismo sin avanzar.

### 8.2 La ANCE: Agencia Nacional de Calidad Educativa

La ANCE es al sistema educativo lo que el BCRA es al sistema financiero: una institución técnica con mandato claro, independencia operativa, y rendición de cuentas pública.

**TABLA 10: Diseño institucional propuesto para la ANCE después del piloto**

| Componente | Diseño | Justificación |
|---|---|---|
| **Naturaleza jurídica** | Unidad ministerial en tranche-1. Eventual ente autárquico tras evaluación y ley posterior. | El piloto cuenta con un responsable sin anticipar la creación de la agencia. |
| **Directorio** | 9 miembros: 3 docentes electos por docentes, 2 académicos por concurso público, 2 representantes de familias por sorteo cívico, 1 representante sindical (designado por centrales), 1 representante estudiantil (>16 años, electo) | Pluralidad sin captura: ningún sector tiene mayoría |
| **Mandato de directores** | 6 años, escalonados (se renueva 1/3 cada 2 años) | No coincide con ciclo electoral. Continuidad garantizada |
| **Director/a Ejecutivo/a** | Concurso público internacional. Mandato 6 años no renovable. Remoción solo por juicio político con 2/3 del Congreso | Blindaje contra remoción arbitraria |
| **Protección presupuestaria** | La educación obligatoria ocupa el tercer escalón de PLANPACTO, equivalente a 0,45% del PBI en el escenario central. La ANCE se financia con su partida aprobada dentro de ese marco. | La protección corresponde a la función educativa, sin piso adicional para la agencia. |
| **Funciones** | Define estándares de Siete Capacidades. Certifica Maestros Creadores. Desarrolla y mantiene PAA. Evalúa resultados. Publica datos abiertos. Coordina Red de EdF. Investiga y publica mejores prácticas | Funciones técnicas, no políticas |
| **Lo que NO hace** | No define contenidos específicos. No designa directores de escuela. No negocia paritarias. No ejecuta presupuesto de escuelas individuales | Evita concentración de poder |
| **Evaluación externa** | Cada 3 años, panel internacional de expertos evalúa a la ANCE y publica informe vinculante | Accountability de la propia institución |

### 8.3 Defensas Anti-Captura

**TABLA 11: Cinco Mecanismos de Captura y Sus Defensas**

| Mecanismo de Captura | Cómo funciona hoy | Defensa PLANEDU |
|---|---|---|
| **Captura curricular ideológica** | Cada gobierno mete contenidos afines a su ideología | Siete Capacidades son habilidades transversales, no contenidos temáticos. No hay "temas" que capturar. |
| **Captura presupuestaria** | El gobierno de turno sub-ejecuta o reasigna fondos educativos | Seguimiento público de la ejecución y del escalón educativo de PLANPACTO |
| **Captura por designación política** | Ministro nombra directores afines | Director ANCE por concurso internacional + mandato no coincidente |
| **Captura sindical** | Sindicatos bloquean cualquier cambio que amenace su poder | 1 asiento sindical en directorio de 9 = voz pero no veto. Pacto de la Dignidad alinea intereses |
| **Captura por inercia** | El sistema absorbe reformas sin cambiar nada | Evaluación externa obligatoria cada 3 años + tablero público |

### 8.4 Tablero Nacional de Educación

Tablero público en tiempo real, inspirado en el Tablero Nacional del PLANISV:

**TABLA 12: KPIs del Tablero Nacional de Educación**

| Indicador | Medición | Target 2031 (tranche-2) | Target 2036 (tranche-3 maduración) | Target 2041 (Visión 2040+) | Responsable |
|---|---|---|---|---|---|
| Capacidades demostradas (portfolio) | Evaluación anual por rúbrica ANCE | 80% de alumnos EdF en nivel "competente" o superior | 80% en EdF + 50% en convencionales | 80% en todo el sistema | ANCE |
| Comprensión lectora (comparable PISA) | Evaluación muestral cada 3 años | Top 50 mundial en cohortes EdF | Top 40 | Top 25 | ANCE + OCDE |
| Bilingüismo (B2 inglés a los 16) | Examen estandarizado | 30% en EdF | 50% en EdF, 20% sistema | 70% en EdF, 40% sistema | ANCE |
| Bienestar docente | Encuesta anual | 70% satisfacción en EdF | 70% EdF, 50% sistema | 70% sistema | ANCE |
| Bienestar estudiantil | Encuesta anual | Mejora de 20% vs. línea base | Mejora de 40% | Mejora de 60% | ANCE |
| Brecha socioeconómica | Diferencia en capacidades entre Q1 y Q5 | Reducción de 20% | Reducción de 40% | Reducción de 60% | ANCE |
| Tasa de graduación secundaria | Registro administrativo | 60% (+7 pp) | 75% (+22 pp) | 85%+ | Ministerios provinciales |
| Inserción laboral, universitaria o contributiva de egresados EdF | Seguimiento de cohortes | Primera cohorte aún no egresó | 80% insertados en 1 año | 90%+ | ANCE + SPU |
| Capacidad de generar valor sin empleo formal | Portfolio de contribución independiente evaluado por ANCE | Programa piloto en 10 EdF | 30% de egresados EdF con proyecto de contribución activo | 60% | ANCE |
| Alfabetización post-laboral | Evaluación de comprensión de DNP, fideicomisos, economía de contribución | Módulo integrado en currículo de EdF | 50% de alumnos de 16+ demuestran comprensión | 80% | ANCE |
| Participación en deliberación de futuro económico | Registro de participación en Paneles Ciudadanos de Futuro | Paneles simulados operativos en 50 EdF | 10% de egresados participaron antes de los 20 | 25% | ANCE + Paneles Ciudadanos |
| Proficiencia lectora (Leer para Encender) | Diagnóstico anual de lectura | 60% de alumnos por debajo del nivel recuperados en 18 meses (EdF) | 80% tasa de recuperación; <15% por debajo del nivel en EdF | 90% recuperación; <10% por debajo del nivel en todo el sistema | ANCE |
| Horas de taller por alumno/año | Registro administrativo | 600+ horas (EdF) | 600+ horas (EdF), 200+ (escuelas de irradiación) | 600+ horas (sistema) | ANCE |
| Emprendimientos estudiantiles lanzados | Registro de emprendimientos | 500 (primeras 50 EdF) | 5.000 (500 EdF) | 15.000+ | ANCE + PLANREP |
| Participación familiar en Leer para Encender | Registro de uso de PAA por familias | 30% de familias en EdF participan activamente | 50% de familias en EdF | 40% de familias en todo el sistema | ANCE + CDT |

---

## SECCIÓN 9: MARCO LEGAL — QUÉ LEYES SE NECESITAN

> *"Una ley no es un deseo. Es una infraestructura. Sin ella, todo lo anterior es un PowerPoint."*

### 9.1 Ley de Refundación Educativa Nacional

La piedra angular legislativa. Contenido mínimo:

1. Declaración de interés nacional de la refundación educativa
2. Creación posterior de la ANCE como ente autárquico con partida auditada dentro de la Escalera de PLANPACTO
3. Establecimiento de las Siete Capacidades como marco curricular nacional
4. Creación de la carrera de Maestro Creador con requisitos y remuneración
5. Establecimiento del Aprendizaje por Dominio como modelo de progresión
6. Creación del portfolio como sistema nacional de evaluación
7. Mandato de desarrollo de la PAA como infraestructura educativa soberana
8. Creación del Fondo Nacional de Refundación Educativa
9. Mecanismo de coordinación federal (modelo 70/30)
10. Cláusula de evaluación internacional obligatoria cada 3 años

**Relación con la Ley 26.206:** No la deroga — la complementa y la supera. Los principios de la 26.206 (obligatoriedad, gratuidad, inclusión) se mantienen. Lo que cambia: el marco curricular, el sistema de evaluación, la formación docente, y la gobernanza.

### 9.2 Ley de Dignidad Docente

Piso salarial = 1.5× salario mediano profesional, indexado trimestralmente. 100 horas/año de formación paga. Carrera por mérito + antigüedad. Año sabático cada 7 años.

### 9.3 Reforma del Estatuto Docente

Mérito junto a antigüedad (no en reemplazo). Portfolio docente. Evaluación por pares. Protección reforzada contra despido arbitrario. Transición voluntaria para docentes en ejercicio. Detalle en Sección 10.4.

### 9.4 Integración con Ley 26.058 (ETP)

Las escuelas técnicas se integran al modelo como Escuelas del Futuro prioritarias. Las competencias ETP se mapean contra las Siete Capacidades.

### 9.5 Hoja de Ruta Legislativa

**TABLA 13: Hoja de Ruta Legislativa**. En el primer tranche solo se ejecuta LMV-05 con adhesión provincial. Las fechas de las demás iniciativas indican preparación de proyectos. Su aplicación exige habilitación posterior y fondos confirmados.

| Instrumento Legal | Prioridad | Plazo | Complejidad Política | Aliados Naturales | Riesgo Principal |
|---|---|---|---|---|---|
| Proyecto de Ley de Refundación Educativa | CRÍTICA | Preparación en 2027. Autarquía de la ANCE sujeta a evaluación del piloto y ley posterior a tranche-1. | Muy alta | Docentes, familias, provincias y academia | Resistencia sindical si falta el Pacto de la Dignidad |
| Ley de Dignidad Docente | CRÍTICA | 2027 (tranche-1) | Media-Alta | CTERA + UDA + CEA + padres | Costo fiscal sujeto al presupuesto disponible, sin adelantar excedentes de PLANREP |
| Reforma del Estatuto Docente | Alta | 2028 (tranche-1) | Alta | UDA + AMET + CEA (los más dialoguistas) | Resistencia de sectores sindicales duros |
| Equipo transitorio de educación dentro del Ministerio | Alta | 2027 (tranche-1) bajo LMV-05 | Media | Poder Ejecutivo | Demora de convenios provinciales |
| Integración ETP-PLANEDU | Media | 2028-2029 (tranche-2 entrada) | Baja | AMET + INET | Complejidad técnica |
| Ley de Primera Infancia | Alta | 2028 (tranche-1) | Media | Ministerio de Salud + UNICEF + ONGs de infancia | Fragmentación de responsabilidades Nación/provincias |
## SECCIÓN 10: ESTRATEGIA SINDICAL — LOS SINDICATOS NO SON EL ENEMIGO

> *"Un sindicato que solo pelea por salario es un sindicato incompleto. Un sindicato que pelea por la dignidad del oficio es invencible."*

Cada reforma educativa en la Argentina de los últimos treinta años chocó contra el mismo muro: los sindicatos docentes. Y cada vez, el gobierno de turno eligió una de dos estrategias perdedoras — confrontar al sindicato (y perder en la calle) o cooptarlo (y perder la reforma). PLANEDU propone una tercera vía: convertir al sindicato en co-arquitecto del cambio. No por ingenuidad — por aritmética política. Un sindicato que participa en el diseño de una reforma que le da a sus afiliados mejores salarios, mejor formación, y mayor prestigio profesional no tiene incentivo racional para oponerse. La clave es que la oferta sea real, no retórica.

### 10.1 El Mapa Sindical: Quién es Quién

La representación gremial docente en la Argentina es un ecosistema complejo, fragmentado por jurisdicción, ideología y nivel educativo. No se puede negociar con "los sindicatos" como si fueran una entidad homogénea. Hay que entender quién es quién, qué quiere cada uno, y dónde están los puntos de convergencia con PLANEDU.

**TABLA 9: El Mapa Sindical Docente Argentino**

| Sindicato | Afiliados Estimados | Alcance | Posición Histórica | Fortaleza | Relación Potencial con PLANEDU |
|---|---|---|---|---|---|
| **CTERA** (Conf. de Trabajadores de la Educación) | ~350.000 | Nacional (federación de sindicatos provinciales) | Históricamente combativo, fuerte identidad política progresista, protagonista de la Carpa Blanca (1997) | Capacidad de movilización nacional, legitimidad histórica | **Aliado estratégico** si se garantiza: mejora salarial, participación en diseño, protección de derechos adquiridos |
| **UDA** (Unión de Docentes Argentinos) | ~50.000 | Nacional | Más moderado, orientación dialoguista, presencia en mesa paritaria nacional | Pragmatismo, disposición al acuerdo | **Socio natural** para pilotaje de nuevos esquemas de carrera |
| **AMET** (Asoc. del Magisterio de Enseñanza Técnica) | ~45.000 | Nacional (escuelas técnicas) | Foco en educación técnica y oficios, menor perfil político | Conocimiento técnico, afinidad con CONSTRUIR | **Aliado natural**: PLANEDU revaloriza la educación técnica y manual |
| **SADOP** (Sindicato Argentino de Docentes Privados) | ~80.000 | Nacional (sector privado) | Pragmático, orientado a condiciones laborales en el sector privado subvencionado | Representación del 30% del sistema | **Interlocutor clave** para convergencia público-privada en Siete Capacidades |
| **SUTEBA** (Sind. Unificado de Trab. de la Educ. de Bs. As.) | ~100.000 | Provincia de Buenos Aires | Fuertemente político, alto nivel de organización, capacidad de paralizar la provincia más grande | Poder territorial, capacidad de bloqueo | **Relación crítica**: sin SUTEBA no hay reforma en PBA. Oferta debe ser irresistible |
| **UDOCBA** (Unión de Docentes de la Prov. de Bs. As.) | ~40.000 | Provincia de Buenos Aires | Alternativa a SUTEBA, menor perfil político | Competencia interna que abre espacio para acuerdos | **Canal alternativo** si SUTEBA resiste |
| **CEA** (Confederación de Educadores Argentinos) | ~30.000 | Nacional | Moderado, foco en profesionalización | Orientación técnica | **Socio para diseño** de carrera docente y portfolio |
| **UTE** (Unión de Trabajadores de la Educación) | ~25.000 | Ciudad de Buenos Aires | Combativo, articulado políticamente | Visibilidad mediática | **Interlocutor** para piloto CABA |

**Lectura estratégica:** La fragmentación sindical es simultáneamente un obstáculo (hay que negociar con muchos actores) y una oportunidad (no se necesita el acuerdo de todos para avanzar — basta con una coalición suficiente). PLANEDU apunta a construir una alianza inicial con CTERA + UDA + AMET + CEA (~475.000 afiliados) que represente masa crítica para legitimar el proceso.

### 10.2 El Pacto de la Dignidad: Sindicatos como Co-Arquitectos

La lección de PLANREP es directa: cuando tratás a los sindicatos como enemigos, te los ganás como enemigos. Cuando los tratás como socios en el diseño, los convertís en co-responsables del resultado. PLANEDU propone un **Pacto de la Dignidad Docente** — un acuerdo formal, público, vinculante — con los siguientes componentes:

**Lo que PLANEDU ofrece a los sindicatos:**

| Componente | Detalle | Valor para el sindicato |
|---|---|---|
| Piso salarial garantizado | Salario docente mínimo = 1.5× salario mediano profesional argentino (~USD 1.200-1.500/mes inicial) | Elimina la pelea salarial como fuente de conflicto |
| Representación en ANCE | 1 de los 9 asientos del Directorio de la ANCE es designado por las centrales sindicales docentes por consenso | Voz y voto en la política educativa nacional |
| Co-diseño de la evaluación docente | Los sindicatos participan en el diseño del sistema de evaluación — no se les impone | Garantiza que la evaluación sea justa, no punitiva |
| Formación como beneficio laboral | 100 horas anuales de desarrollo profesional — pagas, en horario laboral | Mejora las condiciones laborales reales |
| Protección de derechos adquiridos | Ningún docente en ejercicio pierde derechos bajo el marco actual | Seguridad para la base |
| Transición voluntaria | El nuevo marco de carrera se aplica a nuevos ingresantes; los actuales pueden optar voluntariamente | Sin imposición |
| Evolución del rol en el Modelo 3+5 | Mañanas: Maestro como facilitador y coach adaptativo — liberado de la clase expositiva por la PAA, dedicado a sesiones socráticas de alto nivel, mentoría individualizada y acompañamiento emocional. Tardes: Maestro como líder de taller en su área de especialización y pasión — la parte de la enseñanza que lo atrajo a la profesión. | Upgrade profesional: trabajo más significativo, menos repetición mecánica. El Maestro Creador en el Modelo 3+5 hace lo que siempre quiso hacer — y deja lo que siempre odió a la tecnología |

**Lo que los sindicatos aportan a PLANEDU:**

| Componente | Detalle | Valor para PLANEDU |
|---|---|---|
| Aceptación de mérito junto a antigüedad | El avance por mérito (portfolio + evaluación por pares + resultados) se suma al avance por antigüedad, no lo reemplaza | Permite diferenciar calidad sin destruir la carrera |
| Participación activa en formación | Los sindicatos co-organizan programas de formación continua a través de sus redes territoriales | Capilaridad de implementación |
| Compromiso de no-conflicto por salario | Con el piso salarial indexado y garantizado, los sindicatos aceptan que las paritarias se enfoquen en condiciones de calidad, no solo en dinero | Estabilidad del sistema |
| Legitimación del proceso | El apoyo sindical desactiva la narrativa de "reforma impuesta" | Viabilidad política |

### 10.3 Reforma del Sistema de Paritarias: La Paritaria de Calidad

El sistema de paritarias docentes argentino produce un resultado predecible: cada año, entre febrero y marzo, los sindicatos piden un aumento salarial que compense la inflación. El gobierno ofrece menos. Se negocia durante semanas o meses. Si no hay acuerdo, hay paro. Los chicos pierden días de clase. Eventualmente se cierra un número que no satisface a nadie. Y todo vuelve a empezar al año siguiente. El sistema entero gira alrededor del dinero — y mientras gira, nadie habla de calidad.

**TABLA 10: De la Paritaria Salarial a la Paritaria de Calidad**

| Dimensión | Sistema Actual | Sistema PLANEDU |
|---|---|---|
| **Tema central** | Salario nominal | Condiciones de enseñanza y aprendizaje |
| **Frecuencia** | Anual (con reaperturas trimestrales) | Salario: automático (indexado). Calidad: semestral |
| **Mecanismo salarial** | Negociación política | Indexación automática: piso = 1.5× salario mediano profesional, ajustado trimestralmente por IPC + coeficiente de productividad del sector |
| **Qué se negocia** | Solo dinero | Condiciones de aula (ratio alumno/docente, equipamiento, infraestructura), carga horaria, programas de formación, mecanismos de evaluación, criterios de mérito |
| **Resultado típico** | Paro → acuerdo insatisfactorio → más paro | Salario garantizado → diálogo sobre calidad → mejora continua |
| **Días de clase perdidos/año** | 10-30 (promedio nacional, mucho más en provincias conflictivas) | Objetivo: 0 por conflicto salarial |
| **Modelo de referencia** | América Latina (México, Brasil) | Escandinavia: cuando el salario está garantizado, los sindicatos se convierten en defensores de la calidad profesional |

**El mecanismo de indexación salarial:**

| Variable | Valor | Fuente |
|---|---|---|
| Salario mediano profesional argentino (referencia) | ~USD 800/mes (2026) | INDEC, Encuesta Permanente de Hogares |
| Multiplicador PLANEDU | 1.5× | Ley de Financiamiento Educativo PLANEDU |
| Piso salarial docente resultante | ~USD 1.200/mes | Ajuste trimestral automático |
| Mecanismo de ajuste | IPC trimestral + coeficiente de productividad sectorial (0-2% adicional/año) | INDEC + ANCE |
| Techo salarial (Maestro Referente Nacional) | 4× piso (~USD 4.800/mes) | Carrera docente PLANEDU |
| Fuente de financiamiento del incremento | Escenario de régimen con 40% de reasignaciones internas, 30% de incremento presupuestario y hasta 30% de aportes realizados de PLANREP. Si una fuente no alcanza se difiere la incorporación de nuevas cohortes hasta cubrir la diferencia. | Ley de Financiamiento Educativo y partida anual |

Cuando el salario deja de ser tema de disputa, la energía del sistema se libera para lo que importa: cómo enseñar mejor, cómo evaluar mejor, cómo formar mejor, cómo aprender mejor. La experiencia escandinava es inequívoca: en Finlandia, Suecia y Noruega, los sindicatos docentes son los principales aliados de la calidad educativa — porque no necesitan pelear por sobrevivir.

### 10.4 El Estatuto Docente: Reforma sin Traición

El Estatuto del Docente (Ley 14.473 y sus equivalentes provinciales) es el marco legal que regula la carrera docente en la Argentina. Es simultáneamente la mayor conquista laboral del sector y el mayor obstáculo para la mejora de la calidad. Protege el empleo — pero no protege la excelencia. Garantiza estabilidad — pero no garantiza desarrollo profesional. Premia la antigüedad — pero ignora el mérito.

PLANEDU no propone destruir el Estatuto. Propone expandirlo.

**TABLA 11: Reforma del Estatuto — Lo Que Se Mantiene, Lo Que Se Agrega**

| Derecho Actual | Se Mantiene | Lo Que Se Agrega |
|---|---|---|
| Estabilidad en el cargo | **Sí** — reforzada con protección contra despido arbitrario | Evaluación periódica de portfolio + plan de mejora para quienes no alcanzan estándares (apoyo, no sanción) |
| Ascenso por antigüedad | **Sí** — se mantiene como uno de los criterios | Se suma ascenso por mérito: portfolio docente + evaluación por pares + impacto en aprendizaje de alumnos |
| Licencias y beneficios | **Sí** — todos los beneficios actuales se mantienen | Se agrega: año sabático cada 7 años para investigación o formación internacional (con sueldo) |
| Junta de disciplina | **Sí** — con fortalecimiento del debido proceso | Se agrega: mediación previa obligatoria antes de proceso disciplinario |
| Régimen de jubilación | **Sí** — se mantiene el régimen especial | Se agrega: programa de mentoría post-jubilación (docentes jubilados como formadores de nuevas cohortes, con remuneración) |
| Concurso para cargos | **Sí** — se fortalecen los concursos | Se agrega: portfolio docente como componente del concurso (no solo antecedentes y antigüedad) |

**Cláusula de transición:** Todos los docentes en ejercicio al momento de la aprobación de la reforma conservan íntegramente sus derechos bajo el Estatuto vigente. El nuevo marco se aplica obligatoriamente solo a quienes ingresen a la carrera docente después de la fecha de vigencia. Los docentes actuales pueden optar voluntariamente por migrar al nuevo marco — con un incentivo: quienes lo hagan acceden al nuevo esquema salarial (significativamente superior) y a la carrera por mérito. La expectativa es que en 5 años, más del 70% de los docentes actuales hayan migrado voluntariamente — porque la oferta es mejor.

**El Portfolio Docente:** Así como cada alumno tiene un portfolio de creaciones, cada docente tiene un **Portfolio Profesional** que documenta:

| Componente del Portfolio | Qué Incluye | Peso en la Evaluación |
|---|---|---|
| Registro de práctica | Videos de clases (seleccionados por el docente), planificaciones, proyectos diseñados | 25% |
| Impacto en alumnos | Progreso de los alumnos en las Siete Capacidades (datos de PAA + portfolios de alumnos) | 25% |
| Desarrollo profesional | Formación completada, investigaciones, publicaciones, innovaciones pedagógicas | 20% |
| Evaluación por pares | Observación de clases y feedback por otros Maestros Creadores | 15% |
| Retroalimentación de la comunidad | Encuestas de alumnos (mayores de 12) y familias — anónimas, estructuradas | 15% |

La evaluación no es punitiva. El resultado de la evaluación es un **plan de desarrollo individual** que identifica fortalezas y áreas de crecimiento. Solo en casos extremos (evaluación deficiente sostenida por 3 períodos consecutivos, con plan de mejora y acompañamiento documentados) se activa un proceso que puede derivar en reubicación — nunca despido sin proceso. La protección contra la arbitrariedad es más fuerte que en el Estatuto actual, no más débil.

---

## SECCIÓN 11: MARCO PRESUPUESTARIO DETALLADO — QUÉ CUESTA, A DÓNDE VA LA PLATA HOY, Y CÓMO SE PAGA

> *"La pregunta no es si la Argentina puede pagar esta transformación. La pregunta es si puede seguir pagando el costo de no hacerla."*

### 11.1 ¿A Dónde Van los USD 30.000M que Ya Gastamos?

La Argentina gasta aproximadamente el 5-6% de su PBI en educación — un nivel comparable al de Finlandia, Canadá o Australia. La diferencia no está en cuánto gasta sino en cómo lo gasta. Para entender por qué el resultado es tan desastroso con una inversión que no es menor, hay que abrir la caja negra del gasto educativo y mirar adentro.

**TABLA 12: Desglose del Gasto Educativo Actual — ¿A Dónde Va Cada Dólar?**

| Componente | Monto Estimado (USD/año) | % del Total | Eficiencia Evaluada | Diagnóstico |
|---|---|---|---|---|
| **Salarios docentes** | ~18.000M | 60% | Baja | Salarios insuficientes para atraer al tercio superior; distribuidos por antigüedad, no por mérito ni por necesidad territorial |
| **Salarios no docentes y administración** | ~4.500M | 15% | Muy baja | Burocracia excesiva: capas de supervisión, secretarías, direcciones de línea que no llegan al aula. Relación no-docente/docente: 1:3 (países eficientes: 1:8 o mejor) |
| **Infraestructura y mantenimiento** | ~2.500M | 8% | Baja | Mantenimiento reactivo (se repara cuando se rompe), no preventivo. Edificios con 50+ años sin actualización. Sobrecostos por urgencia. Escuelas sin gas, sin agua, sin techos en condiciones |
| **Programas y materiales didácticos** | ~2.000M | 7% | Variable | Proliferación de programas nacionales y provinciales sin evaluación de impacto. Libros distribuidos que no se usan. Netbooks entregadas sin formación docente ni conectividad |
| **Comedores escolares y asistencia social** | ~1.500M | 5% | Media | Llega a los beneficiarios, pero calidad nutricional deficiente. Menús diseñados por costo, no por nutrición. Desconexión con producción local (oportunidad PLANISV desperdiciada) |
| **Transferencias a universidades nacionales** | ~1.500M | 5% | No evaluada sistemáticamente | Autonomía universitaria impide evaluación externa de eficiencia. Universidades con tasas de graduación del 25-30%. Sin rendición de cuentas comparable a otros niveles |
| **TOTAL** | **~30.000M** | **100%** | **ROI del sistema: el peor de la OCDE por dólar gastado** | **El 75% del gasto va a salarios (docentes + no docentes) que no producen resultados proporcionales** |

**La matemática del fracaso:** La Argentina gasta ~USD 2.500 por alumno por año (para ~12 millones de estudiantes). Chile gasta ~USD 3.500, pero obtiene resultados PISA 40-50 puntos superiores. Corea del Sur gasta ~USD 8.000 y obtiene resultados 150 puntos superiores. Pero Vietnam gasta ~USD 700 por alumno y obtiene resultados PISA superiores a los argentinos. El gasto por alumno no explica la diferencia. Lo que explica la diferencia es en qué se gasta cada dólar, cómo se selecciona y forma a los docentes, qué se enseña, cómo se evalúa, y a quién se rinde cuentas.

### 11.2 Costo de PLANEDU: Desglose Honesto

La Tabla 13 estima el costo de ampliar el sistema por etapas. Para el tramo 2027–2029 se usa un promedio anual de diseño que incluye obras posteriores al piloto. Durante los primeros 24 meses rige exclusivamente el presupuesto de alfabetización, asistencia y tutoría del libro mayor. Toda actividad común a ambas cuentas se registra una sola vez.

**TABLA 13: Costo Incremental de PLANEDU — Desglose por Componente y Fase**

| Componente | 2027–2029 (USD M/año) | 2030–2033 (USD M/año) | 2034–2038 (USD M/año) | Desde 2039 (USD M/año) | Nota |
|---|---|---|---|---|---|
| **Pilar I: Formación de Maestros Creadores** | 500 | 1.000 | 800 | 300 | Residencia de Transformación (2.000→10.000→25.000 docentes), infraestructura de formación, formadores |
| **Pilar I: Incremento salarial docente** | 200 | 800 | 3.000 | 8.000 | Phased: 2027-2029 (tranche-2 entrada): 5.000 docentes al nuevo salario (EdF). 2030-2033 (tranche-3): 25.000. 2034-2038 (tranche-3 maduración): 100.000. Régimen: 500.000 |
| **Pilar II: PAA 2.0 — Plataforma AI Socrática + Adaptativa** | 400 | 600 | 500 | 300 | Desarrollo expandido: Socrática + Adaptativa + Leer para Encender + Dash Argentino + motor de talleres + tracking de emprendimientos. Incluye infraestructura de servidores, equipo de desarrollo |
| **Equipamiento de talleres + fondo semilla de emprendimientos** | 200 | 300 | 200 | 100 | Equipamiento para 24+ talleres por EdF (herramientas, materiales, tecnología) + fondo semilla para emprendimientos estudiantiles (edades 14+). Incluye reposición y actualización |
| **Pilar III: 500 Escuelas del Futuro** | 150 | 450 | 450 | 500 | A USD 9M por escuela, 50, 200 y 250 escuelas adicionales en períodos de 3, 4 y 5 años. Se promedia la inversión de cada etapa. Desde 2039 se estima mantenimiento. |
| **Pilar IV: Bilingüismo** | — | — | — | — | Incluido en Pilar I (formación) y Pilar II (PAA). No es costo separado |
| **Pilar V: ANCE + Gobernanza** | 100 | 80 | 80 | 80 | Creación del organismo, staff técnico, sistemas de evaluación, tablero público |
| **S6: Primera Infancia (Centros 0-5 años)** | 300 | 500 | 700 | 500 | Construcción y operación de Centros de Primera Infancia vinculados a EdF. 500 centros en 12 años |
| **S6: Comedores + bienestar estudiantil** | 200 | 400 | 500 | 500 | Upgrade de comedores a estándar nutricional PLANISV + gabinetes psicopedagógicos + becas |
| **TOTAL INCREMENTAL** | **2.050** | **4.130** | **6.230** | **10.280** | Promedios anuales de diseño sobre el gasto existente, sujetos a habilitación y financiamiento. |

**Notas de consistencia interna:**

| Verificación | Cálculo | Resultado |
|---|---|---|
| Incremento salarial desde 2039 | 500.000 docentes × incremento promedio de ~USD 16.000/año (~USD 1.333/mes de aumento) | ~USD 8.000M/año ✓ |
| Costo por Escuela del Futuro (construcción) | USD 4.500M total ÷ 500 escuelas | ~USD 9M/escuela (consistente con estándares internacionales para escuelas de 500-800 alumnos con infraestructura avanzada) ✓ |
| Costo PAA por alumno (a régimen) | USD 300M ÷ 12M alumnos | ~USD 25/alumno/año |
| Costo de construcción y equipamiento por centro de primera infancia | Hipótesis de USD 2.000M de inversión en 500 centros | ~USD 4M por centro. La fila anual de la Tabla 13 incluye también la operación. |

### 11.3 ¿De Dónde Sale la Plata? — Fuentes Específicas con Montos

**TABLA 14: Fuentes potenciales para ampliar PLANEDU**. Cada fuente requiere monto, responsable y ejercicio en el libro mayor. El costo evitado se registra solo como menor gasto al verificarse.

| Fuente | Potencial anual (USD M) | Primera ventana posible | Mecanismo | Condición |
|---|---|---|---|---|
| **Reasignación administrativa** | 1.500–2.500 | Desde 2027 | Menos capas de supervisión, trámites digitales y fusión de programas redundantes. Se compara la ejecución antes y después. | Sujeta al monto liberado y reasignado a educación, separado de F01 |
| **Ahorro fiscal de PLANREP (asignación consolidada)** | 1.500–3.500 a régimen | Primer giro posible en 2032–2036 | F06 solo tras superávit sostenido, verificado y distribuido. El 10% del saldo ilustrativo de USD 12.050M daría USD 1.205M en transición. A régimen, 10–15% del saldo real, incluido el Fondo de Convergencia. | Condicionada al giro efectivo |
| **Incremento gradual del gasto educativo (5%→7% del PBI)** | 2.000–4.000 | Desde 2031 | Partidas adicionales aprobadas, netas de las transferencias y reasignaciones de las demás filas. | Presupuesto de cada ejercicio |
| **Eficiencia en infraestructura de PLAN24CN** | 0 | Solo si se habilita la construcción | A USD 9M por escuela, compartir infraestructura en 24 escuelas permitiría ahorrar una sola vez USD 43,2–64,8M (20–30% de USD 216M). PLAN24CN sigue en diseño. | Excluida del financiamiento anual |
| **Asociaciones público-privadas (edtech)** | 200–500 | Desde 2028 | Desarrollo conjunto de módulos de la PAA y licencias. | Solo aportes efectivamente contratados |
| **Créditos internacionales (BID, Banco Mundial, CAF)** | 1.000–3.000 | Tras aprobación y desembolso | Deuda para inversión educativa. Se usa únicamente el desembolso del ejercicio y se registra su servicio. | Sin línea comprometida para la expansión |
| **Suma indicativa de las bandas anuales** | **6.200–13.500** | Si coinciden todas a régimen | Sin PLANREP ni ahorros de ciudades nuevas, USD 4.700–10.000M. Aun el extremo superior quedaría USD 280M por debajo del costo anual de régimen de USD 10.280M. El crédito no es ingreso recurrente. | Revisar cobertura por ejercicio antes de expandir |

### 11.4 La Ruta Fiscal: Del 5% al 7% del PBI en 12 Años

**TABLA 15: Progresión objetivo del gasto educativo**. Las cifras en dólares usan el PBI de referencia fijo de 2026 para comparar porcentajes. El monto anual aprobado y el costo por etapa se presentan por separado. Las metas de escuelas son acumuladas y dependen de cobertura efectiva.

| Año | Gasto Educativo (% PBI) | Incremento vs. Actual | Monto Incremental Estimado (USD M) | Fuente Principal del Incremento | Hito de expansión |
|---|---|---|---|---|---|
| 0 (actual) | 5.0% | — | — | — | — |
| 1 | 5.2% | +0.2% | ~1.000 | F01 y F10 según asignación | Equipo ministerial + primeras 50 EdF en diseño + cohorte fundacional |
| 2 | 5.4% | +0.4% | ~2.000 | Convenios y fondos aprobados tras habilitar la expansión | Construcción 50 EdF + PAA beta + 2.000 Maestros Creadores |
| 3 | 5.6% | +0.6% | ~3.000 | Reasignación + créditos (PLANREP aún en déficit) | 50 EdF operativas + PAA v1.0 + salarios nuevos para EdF |
| 4 | 5.7% | +0.7% | ~3.500 | Reasignaciones disponibles, sin adelanto de F06 | Expansión a 100 EdF + evaluación de impacto |
| 5 | 5.9% | +0.9% | ~4.500 | Incremento presupuestario confirmado | 150 EdF + 5.000 Maestros Creadores |
| 6 | 6.0% | +1.0% | ~5.000 | Incremento legislado y F06 solo si se verifica y transfiere | 200 EdF + PAA disponible para sistema |
| 7 | 6.2% | +1.2% | ~6.000 | + Eficiencias de escala | 250 EdF + programa bilingüe consolidado |
| 8 | 6.3% | +1.3% | ~6.500 | + Primeros retornos económicos medibles | 300 EdF + primera cohorte PISA |
| 9 | 6.5% | +1.5% | ~7.500 | F06 hasta el monto liquidado | 400 EdF + 15.000 Maestros Creadores |
| 10 | 6.6% | +1.6% | ~8.000 | Combinación de todas las fuentes | 450 EdF + salarios convergiendo |
| 11 | 6.8% | +1.8% | ~9.000 | + Ingresos por exportación PAA | 480 EdF + irradiación al sistema |
| 12 | 7.0% | +2.0% | ~10.000 | Fuentes confirmadas, con revisión de brecha de régimen | 500 EdF + transformación sistémica en curso |

**Supuestos clave:**
- Crecimiento del PBI: 2-3% anual promedio (conservador, dado efecto combinado de las iniciativas ¡BASTA!)
- PBI base: ~USD 500.000M (2026), creciendo a ~USD 650.000-700.000M en 2038 (tranche-3 maduración)
- Cada 0.1% de un PBI de USD 600.000M = USD 600M
- PLANREP estima un déficit anual de USD 350M en 2030–2032. La primera proyección de superávit es de USD 12.050M anuales en 2032–2036. Los USD 26.000M anuales corresponden a la visión 2040+. Ver Tabla 11 de PLANREP.
- Antes de verificar el excedente sostenido, PLANEDU cuenta con cero de F06. Cada giro incluye el Fondo de Convergencia. El escalón educativo de PLANPACTO protege la función y no genera un segundo ingreso.

### 11.5 ROI — Por Qué Esto Es La Mejor Inversión del País

La literatura económica sobre retorno de la inversión educativa es una de las más robustas de las ciencias sociales. Los datos son consistentes a través de décadas, países y metodologías:

**TABLA 16: Evidencia Internacional de Retorno de la Inversión Educativa**

| Fuente / Estudio | Hallazgo Principal | Aplicación a Argentina |
|---|---|---|
| **Heckman (2006, Nobel de Economía)** | ROI de intervención en primera infancia: **13:1** (USD 13 de retorno por cada USD 1 invertido) | Los Centros de Primera Infancia de PLANEDU (S6) son la inversión con mayor retorno de todo el programa |
| **Hanushek & Woessmann (2015)** | Cada desviación estándar de mejora en PISA = +2% de crecimiento del PBI a largo plazo | Si Argentina mejora 50 puntos PISA (de 388 a 438, nivel Chile actual), el efecto sobre el PBI es ~1% anual adicional = USD 5.000-7.000M/año |
| **Psacharopoulos & Patrinos (2018, Banco Mundial)** | Retorno privado de cada año de educación de calidad: **8-13%** de incremento en ingresos | 500.000 docentes mejor formados × millones de alumnos mejor educados = incremento de productividad masivo |
| **McKinsey (2007, "How the World's Best...")** | Sistemas que mejoran la calidad docente (selección + formación + remuneración) obtienen mejoras medibles en 3-5 años | La estrategia de Maestros Creadores está directamente alineada con la evidencia |
| **OCDE (2019)** | Países que invierten en educación temprana y formación docente obtienen el mayor ROI educativo | PLANEDU combina ambos: Primera Infancia + Maestros Creadores |

**TABLA 17: ROI Proyectado de PLANEDU a 20 Años**

| Beneficio | Valor Estimado (20 años, acumulado) | Mecanismo | Confianza |
|---|---|---|---|
| Incremento de PBI per cápita por mayor productividad | USD 100.000–200.000M | +8-13% de productividad por año de educación de calidad. Si PLANEDU mejora el equivalente a 2-3 años de educación de calidad para 12M de estudiantes, el efecto macro es transformador | Alta (evidencia robusta) |
| Reducción de gasto en seguridad y criminalidad | USD 50.000–100.000M | Correlación directa: cada año de educación de calidad reduce la tasa de criminalidad en 10-15%. Ahorro en policía, justicia, cárceles, pérdida de productividad | Alta |
| Reducción de gasto en salud pública | USD 30.000–60.000M | Personas mejor educadas: mejor prevención, mejor nutrición, menos enfermedades crónicas, menor uso de emergencias | Alta |
| Reducción de gasto en programas sociales | USD 20.000–40.000M | Personas con capacidades reales necesitan menos asistencia estatal. Complemento con PLANREP | Media-Alta |
| Retención de talento (menor fuga de cerebros) | USD 20.000–40.000M | Profesionales que encuentran oportunidades locales no emigran. Cada profesional retenido = producción + consumo + impuestos local | Media |
| Exportación de servicios educativos y tecnológicos | USD 10.000–30.000M | PAA licenciada a 10+ países × 500M de hispanohablantes. Formación de Maestros Creadores como servicio exportable | Media (depende de ejecución) |
| Fortalecimiento democrático e institucional | Incuantificable pero decisivo | Ciudadanos que piensan críticamente votan mejor, exigen mejor, gobiernan mejor. Menos populismo, menos corrupción tolerada, mejores instituciones | — |
| Primera infancia (efecto Heckman) | USD 40.000–80.000M | 500 Centros de Primera Infancia × ROI de 13:1 × 15 años de operación | Alta (Heckman) |
| **BENEFICIOS BRUTOS ESTIMADOS** | **USD 270.000–550.000M** | Suma simple de los rubros cuantificados. Pueden superponerse y no constituyen caja fiscal. | — |
| **COSTO INCREMENTAL DE PLANEDU (20 años)** | **USD 136.060M** | A valores comparables, 3 × 2.050 + 4 × 4.130 + 5 × 6.230 + 8 × 10.280 millones, según Tabla 13. | — |
| **Relación beneficio bruto/costo** | **1,98 a 4,04** | Cociente simple sin descuento. Falta depurar solapamientos y fechar cada beneficio para calcular el retorno neto. | — |

**La prueba fiscal** es comparar año a año los desembolsos con la mejora educativa medida. Que una inversión pueda dejar beneficios sociales importantes en veinte años no dice cuándo se recupera en caja. La expansión requiere presupuesto aun cuando el beneficio esperado supere el costo.

---

## SECCIÓN 12: PROVINCIAS COMO ACTORES — 24 REALIDADES, UNA ESTRATEGIA

> *"La Argentina no tiene un sistema educativo. Tiene 24 sistemas educativos que fingen coordinarse."*

### 12.1 El Mapa Educativo Provincial

La descentralización educativa de los años '90 transfirió las escuelas nacionales a las provincias sin transferir los recursos ni las capacidades técnicas para gestionarlas. El resultado es un mosaico de 24 jurisdicciones con diferencias abismales en inversión, calidad y resultados. Un chico que nace en la Ciudad de Buenos Aires tiene una probabilidad radicalmente diferente de recibir una buena educación que un chico que nace en Formosa o en Santiago del Estero — y esa diferencia no la eligió ninguno de los dos.

**TABLA 18: Mapa Educativo Provincial — Las 24 Realidades**

| Provincia | Gasto Educ. Per Cápita (USD/año) | Resultado PISA Estimado* | Tasa Graduación Secundaria | Docentes c/ Título Univ. | Desafío Principal | Oportunidad PLANEDU |
|---|---|---|---|---|---|---|
| **CABA** | ~4.500 | ~420 | ~75% | ~55% | Desigualdad intra-jurisdiccional (sur vs. norte); alta inversión con resultados mediocres | Piloto de Escuelas del Futuro urbanas; laboratorio de innovación |
| **Buenos Aires** | ~2.200 | ~380 | ~48% | ~30% | Tamaño del sistema (~4.5M alumnos, 40% del país); heterogeneidad extrema; sindicatos fuertes | Escala: si funciona en PBA, funciona en cualquier lado. 50+ EdF prioritarias |
| **Córdoba** | ~2.800 | ~395 | ~55% | ~38% | Sistema grande con bolsones de pobreza en norte provincial; universidades fuertes pero desconectadas del sistema | Alianza con UNC para formación de Maestros Creadores; EdF en norte cordobés |
| **Santa Fe** | ~2.600 | ~390 | ~52% | ~35% | Violencia urbana en Rosario afecta asistencia y retención; brecha urbano-rural | EdF como refugio seguro + Escuela Abierta como estrategia anti-violencia |
| **Mendoza** | ~2.400 | ~385 | ~50% | ~32% | Aislamiento geográfico de zonas rurales; temporalidad agrícola afecta asistencia | PAA en modo offline para zonas sin conectividad; calendario flexible |
| **Tucumán** | ~1.800 | ~360 | ~42% | ~25% | Alta pobreza infantil; malnutrición; infraestructura escolar deteriorada | Centros de Primera Infancia + comedores PLANISV como prioridad |
| **Misiones** | ~1.600 | ~350 | ~38% | ~22% | Trilingüismo (español-guaraní-portugués); frontera porosa; pobreza rural extrema | Bilingüismo como fortaleza (no déficit); integración de saberes guaraníes; EdF bilingüe |
| **Formosa** | ~1.400 | ~340 | ~35% | ~20% | Dependencia extrema del empleo público provincial; infraestructura mínima; comunidades originarias desatendidas | Fondo de Convergencia como incentivo; EdF con componente de saberes originarios; PAA offline |
| **Chubut** | ~3.200 | ~390 | ~50% | ~35% | Conflicto docente crónico (meses de paro); aislamiento de localidades; población dispersa | Piso salarial indexado elimina causa principal de conflicto; PLANREP-Móvil educativo |
| **Neuquén** | ~3.000 | ~385 | ~48% | ~33% | Sindicato docente (ATEN) extremadamente combativo; riqueza petrolera no se traduce en calidad educativa | Pacto de la Dignidad como caso testigo; coparticipación de regalías hacia PLANEDU provincial |

*Los resultados PISA se reportan a nivel nacional. Las estimaciones provinciales se basan en las pruebas Aprender (nacionales) correlacionadas con puntajes PISA. Son aproximaciones, no datos exactos.*

### 12.2 La Estrategia Federal: El Modelo 70/30

La Constitución Nacional (Art. 5) establece que las provincias son responsables de la educación primaria. La Ley de Educación Nacional (26.206) establece un marco federal que las provincias aplican con amplia autonomía. PLANEDU no puede ni debe centralizar la educación — pero puede establecer un piso de calidad nacional que ninguna provincia tenga excusa para no cumplir.

**El Modelo 70/30:**

| Dimensión | 70% Nacional (ANCE define) | 30% Provincial (cada provincia adapta) |
|---|---|---|
| **Currículo** | Las Siete Capacidades y sus estándares de dominio por nivel | Contenidos locales: historia provincial, geografía regional, economías locales, proyectos comunitarios específicos |
| **Evaluación** | Marco de portfolio + rúbricas nacionales + evaluación externa por ANCE | Selección de proyectos locales, pasantías en empresas regionales, integración con economía provincial |
| **Formación docente** | Estándares de formación de Maestros Creadores + certificación ANCE | ISFDs provinciales adaptan contenidos a realidades locales (rural, urbano, fronterizo, originario) |
| **Plataforma AI** | PAA nacional con contenido core, interfaz, infraestructura | Módulos de contenido local desarrollados por equipos provinciales con apoyo de ANCE |
| **Idiomas** | Español + inglés (bilingüismo universal) | Tercer idioma: cada provincia define según su realidad (guaraní en Misiones/Corrientes, mapuzugun en Neuquén/Río Negro, quechua en NOA, portugués en frontera con Brasil) |
| **Infraestructura** | Estándares de diseño de Escuelas del Futuro (PLAN24CN) | Materiales locales, adaptación climática, integración con entorno regional |
| **Gobernanza** | ANCE como ente regulador + evaluador nacional | Consejos Escolares con participación comunitaria local + articulación con gobierno provincial |

**Por qué 70/30 y no 100/0 ni 50/50:**

| Alternativa | Problema | Por qué PLANEDU no la elige |
|---|---|---|
| 100% nacional (centralización total) | Viola la Constitución; ignora realidades locales; genera resistencia provincial máxima | Políticamente inviable y pedagógicamente equivocado |
| 50/50 (federalismo puro) | Reproduce las asimetrías actuales; las provincias pobres no tienen capacidad técnica para diseñar currículo de calidad | Perpetúa la desigualdad |
| 70/30 (federalismo con piso) | Garantiza calidad nacional + permite adaptación local | **Equilibrio óptimo entre equidad y autonomía** |

### 12.3 Pactos Educativos Bilaterales

PLANEDU no se impone por decreto nacional. Se negocia provincia por provincia a través de **Pactos Educativos Bilaterales** — acuerdos formales entre la ANCE y cada gobierno provincial que establecen compromisos mutuos.

**TABLA 19: Estructura del Pacto Educativo Bilateral**

| Componente | Compromiso Nacional (ANCE) | Compromiso Provincial |
|---|---|---|
| **Escuelas del Futuro** | Financia 70% de construcción/adaptación + equipamiento + PAA | Provee terrenos + financia 30% + garantiza personal no docente |
| **Maestros Creadores** | Financia formación + certificación + diferencial salarial Años 1-5 | Absorbe costo salarial a partir de 2032 (tranche-3 entrada) (con apoyo del Fondo de Convergencia) |
| **PAA** | Provee plataforma + dispositivos + conectividad (integrado con PLAN24CN) | Provee contenido local + soporte técnico provincial |
| **Evaluación** | Evaluación externa anual de cada escuela (publicada) | Acepta evaluación + implementa planes de mejora |
| **KPIs** | Define KPIs nacionales + provee asistencia técnica | Publica resultados + rinde cuentas ante comunidad |
| **Financiamiento** | Fondo de Convergencia Educativa + créditos blandos | Co-financiamiento + transparencia presupuestaria |

**Cronograma de firma de Pactos:**

| Año | Provincias Objetivo | Estrategia |
|---|---|---|
| 1 | 6-8 provincias "early adopters" (CABA, Córdoba, Santa Fe, Mendoza, Neuquén, Entre Ríos, San Luis, Tierra del Fuego) | Provincias con capacidad técnica y voluntad política. Efecto demostración |
| 2-3 | 8-10 provincias adicionales (Buenos Aires, Tucumán, Salta, Jujuy, Río Negro, Chubut, Misiones, La Pampa, Corrientes, Catamarca) | Incluye provincias grandes y provincias con alta necesidad |
| 3-5 | Restantes 6-10 provincias | Las que inicialmente resistieron ven resultados en las otras y se suman. Fondo de Convergencia como incentivo decisivo |

### 12.4 El Fondo de Convergencia Educativa

La coparticipación federal distribuye recursos con criterios que no tienen nada que ver con la calidad educativa. El resultado: las provincias con peores resultados reciben frecuentemente menos por alumno, no más. El Fondo de Convergencia Educativa invierte esa lógica.

**TABLA 20: Fondo de Convergencia Educativa — Diseño**

| Parámetro | Valor | Justificación |
|---|---|---|
| **Tamaño del Fondo** | Objetivo de USD 1.000–2.000M/año a régimen | Parte de la asignación educativa de F06 con tope en lo efectivamente recibido. La primera ventana posible es 2032–2036, tras superávit sostenido y verificado de PLANREP. Sin transferencia, se difiere la expansión financiada por este Fondo. |
| **Criterio de distribución** | Inversamente proporcional a resultados educativos + directamente proporcional a pobreza infantil | Las provincias que más necesitan reciben más. Principio de equidad, no de premio |
| **Condicionalidad** | Adopción de Siete Capacidades + firma de Pacto Bilateral + transparencia presupuestaria + publicación de resultados | No se impone el modelo completo de golpe — se exige compromiso con estándares mínimos y transparencia |
| **Mecanismo de asignación** | Fórmula automática (no discrecional) publicada y auditable | Elimina negociación política. Cada provincia sabe exactamente cuánto le corresponde y por qué |
| **Administración** | ANCE (no Ministerio de Educación, no Ministerio de Economía) | Aislado de la política partidaria |
| **Rendición de cuentas** | Publicación trimestral de ejecución + evaluación anual de impacto | Transparencia total |

**Ejemplo de distribución (estimación con Fondo de USD 1.500M/año):**

| Grupo de Provincias | Provincias | Asignación Estimada Per Cápita Estudiantil | Total Estimado |
|---|---|---|---|
| **Alta necesidad** (bajo rendimiento + alta pobreza) | Formosa, Chaco, Santiago del Estero, Misiones, Corrientes, Catamarca | +USD 300-500/alumno/año | ~USD 500M |
| **Necesidad media** (rendimiento medio + pobreza media) | Tucumán, Salta, Jujuy, San Juan, La Rioja, Entre Ríos | +USD 150-300/alumno/año | ~USD 450M |
| **Necesidad moderada** (rendimiento medio-alto + pobreza baja-media) | Buenos Aires (por volumen), Córdoba, Santa Fe, Mendoza, Chubut, Neuquén | +USD 50-150/alumno/año | ~USD 400M |
| **Baja necesidad** (rendimiento alto + pobreza baja) | CABA, Tierra del Fuego, La Pampa, San Luis | +USD 0-50/alumno/año | ~USD 150M |

El Fondo no castiga a las provincias que ya invierten bien — les da menos adicional porque necesitan menos. Pero ninguna provincia queda excluida. El mensaje es claro: la calidad educativa no es un privilegio geográfico — es un derecho constitucional, y el Estado nacional lo garantiza con recursos reales.

---

## SECCIÓN 13: EL SECTOR PRIVADO — ALIADOS, NO ENEMIGOS

> *"La educación pública no se defiende peleando contra la educación privada. Se defiende siendo tan buena que la privada quiera copiarla."*

El 30% de los estudiantes argentinos — casi 4 millones — asisten a escuelas privadas. Ignorarlos sería una irresponsabilidad; combatirlos sería una estupidez. PLANEDU no es un plan para la educación pública — es un plan para la educación argentina. El sector privado tiene un rol que jugar, y ese rol no es ser enemigo ni ser patrón: es ser aliado en una transformación que beneficia a todos.

### 13.1 Las Escuelas Privadas: Convivencia y Convergencia

El ecosistema de educación privada en Argentina no es homogéneo. Hay que distinguir tres realidades muy distintas:

**TABLA 21: El Ecosistema de Educación Privada Argentina**

| Tipo | Cantidad Estimada | Alumnos | Financiamiento | Calidad Promedio | Relación con PLANEDU |
|---|---|---|---|---|---|
| **Subvencionadas 100%** (el Estado paga todos los salarios docentes) | ~4.000 escuelas | ~1.500.000 | 100% estatal para salarios + cuota "voluntaria" de familias | Variable — muchas no superan a la pública | **Adopción obligatoria** de Siete Capacidades como condición de subsidio (plazo: 10 años) |
| **Subvencionadas parcial** (el Estado paga parte de los salarios) | ~3.000 escuelas | ~1.000.000 | 40-80% estatal + cuota familiar | Media-Alta | **Adopción gradual** incentivada: acceso a PAA + formación de Maestros Creadores a cambio de adoptar marco |
| **No subvencionadas** (financiamiento 100% privado) | ~2.500 escuelas | ~500.000 | 100% cuota familiar | Alta (con excepciones) | **Adopción voluntaria**: ANCE evalúa y publica resultados de todas las escuelas. Siete Capacidades como marco de referencia, no como imposición |

**La lógica del subsidio:** Si el Estado argentino paga el salario de un docente en una escuela privada — como hace con aproximadamente 60% de las escuelas privadas del país — tiene derecho a exigir estándares de calidad a cambio. Hoy, esos estándares son mínimos y rara vez verificados. PLANEDU propone un quid pro quo claro:

| Lo que el Estado da | Lo que el Estado pide a cambio | Plazo |
|---|---|---|
| Subsidio salarial 100% | Adopción completa de Siete Capacidades + evaluación ANCE + publicación de resultados | 10 años (con asistencia técnica y formación gratuita) |
| Subsidio salarial parcial | Adopción de marco de Siete Capacidades + evaluación ANCE | 10 años |
| Sin subsidio | Evaluación ANCE publicada (sin obligación de adoptar Siete Capacidades) | Inmediato |

Las escuelas privadas que no quieran adoptar las Siete Capacidades son libres de no hacerlo — pero si reciben dinero público, deben rendir cuentas públicas. Y todas las escuelas, públicas y privadas, tendrán sus resultados publicados en el Tablero Nacional de ANCE. La transparencia iguala.

### 13.2 Empresas Edtech: Co-Desarrollo de la PAA

La Plataforma Argentina de Aprendizaje (PAA) no se construye en un sótano del Ministerio de Educación. Se construye como infraestructura abierta con participación del sector privado tecnológico.

**TABLA 22: Modelo de Co-Desarrollo de la PAA**

| Capa | Responsable | Modelo | Ejemplo |
|---|---|---|---|
| **Core platform** (infraestructura, datos, API, motor de AI) | Estado argentino (a través de ANCE + equipo técnico soberano) | Open source, con infraestructura disponible e interoperabilidad del estadio A de PLANDIG | Como Linux: el kernel es público y auditable |
| **Módulos de contenido** | Empresas edtech argentinas e internacionales | Competencia abierta: empresas desarrollan módulos que cumplen estándares ANCE | Como apps en una tienda: compiten por calidad |
| **Dispositivos** | Fabricantes nacionales e internacionales (licitación) | Licitación pública con requisitos de durabilidad, reparabilidad y costo | Tablets educativas con specs definidos por ANCE |
| **Conectividad** | Red pública existente + operadores privados | Infraestructura pública + última milla privada donde sea necesario | Similar a red eléctrica: infraestructura troncal pública, distribución mixta |

**Modelo de negocio para empresas:**

| Oportunidad | Modelo de Ingreso | Mercado Potencial |
|---|---|---|
| Desarrollo de módulos para PAA | Licencia por uso en Argentina (gratuito para estudiantes, pago para empresas que usan la plataforma para capacitación corporativa) | 12M estudiantes + empresas |
| Licenciamiento internacional | Revenue share 70/30 (empresa/Estado) por venta de módulos a otros países hispanohablantes | 500M hispanohablantes en 20+ países |
| Servicios de implementación | Contratos de asistencia técnica para provincias y escuelas | 50.000 escuelas |
| Analytics educativo | Datos anonimizados y agregados (nunca individuales) para investigación y mejora de productos | Mercado global de edtech (~USD 400B en 2030) |

**Salvaguardas:**

| Riesgo | Salvaguarda |
|---|---|
| Captura corporativa de la plataforma | Core platform es open source; ninguna empresa tiene exclusividad; ANCE controla API y estándares |
| Privacidad de datos de estudiantes | Ley específica: datos de estudiantes menores NUNCA se comparten con terceros. Datos agregados y anonimizados sí, bajo protocolo de ANCE |
| Dependencia tecnológica de un proveedor | Arquitectura modular: cualquier módulo puede ser reemplazado sin afectar el sistema |
| Obsolescencia de dispositivos | Licitación cada 3 años con requisito de actualización OTA (over-the-air). Dispositivos diseñados para 5+ años de vida útil |

### 13.3 El Pacto Escuela-Empresa: Pasantías y Mentorías

Desde los 14 años, los alumnos de las Escuelas del Futuro pasan 1-2 días por semana en pasantías rotativas en el mundo real. Esto requiere una red organizada de empresas, talleres, estudios, hospitales, fincas, laboratorios y organizaciones dispuestas a recibir estudiantes.

**TABLA 23: El Programa Nacional de Pasantías Educativas**

| Parámetro | Valor | Mecanismo |
|---|---|---|
| **Alumnos participantes (a régimen)** | ~250.000/año (alumnos de 14-18 en 500 EdF) | Cada alumno rota por 2-3 pasantías por año |
| **Empresas/organizaciones necesarias** | ~50.000 (10+ por EdF) | Registro nacional gestionado por ANCE + cámaras empresariales |
| **Horas por semana** | 8-12 horas (1-2 días) | Integradas en el horario escolar, no adicionales |
| **Compensación al estudiante** | No salarial (no es empleo). Viáticos + seguro + materiales | Financiado por Fondo de Pasantías (Estado + empresa 50/50) |
| **Beneficio para la empresa** | Crédito fiscal del 150% del costo de la pasantía + acceso temprano a talento + reputación comunitaria | Ley de Incentivo a la Formación en el Trabajo |
| **Supervisión** | Mentor empresarial (designado por la empresa) + Maestro Creador (designado por la escuela) | Evaluación conjunta incorporada al portfolio del alumno |
| **Sectores prioritarios** | Alineados con Ocho Ramas del Trabajo Vivo (PLANREP): artesanía, cuidado, alimentación, construcción, experiencia, industria creativa, economía circular, regeneración ambiental + tecnología, ciencia, servicios profesionales | Diversidad de experiencias garantizada |
| **Plataforma digital** | Red Nacional de Pasantías: matchmaking escuela-empresa, seguimiento, evaluación, portfolio | Integrada con PAA |

**Conexión con Emprendimientos Estudiantiles (Sección 4.7):** A partir de los 14 años, las pasantías se complementan con los emprendimientos estudiantiles reales del Modelo 3+5. Mientras la pasantía enseña a trabajar *dentro* de una estructura existente (empresa, taller, organización), el emprendimiento enseña a crear valor *desde cero*. Los Centros de la Vida de PLANREP son el puente: un estudiante puede hacer su pasantía en un Centro y simultáneamente incubar su propio emprendimiento usando la infraestructura del mismo Centro. Los Maestros de Oficio de PLANREP mentorean tanto pasantías como emprendimientos — garantizando estándares de calidad y conexión con el mundo real. La Red Nacional de Pasantías integrada en la PAA conecta ambos mundos: match de pasantías + registro de emprendimientos + seguimiento de portfolio.

**Lo que cada parte obtiene:**

| Actor | Beneficio Concreto |
|---|---|
| **Estudiante** | Experiencia real, descubrimiento vocacional, portfolio con evidencia de trabajo, red de contactos, habilidades blandas que la escuela sola no da |
| **Empresa** | Pipeline de talento pre-formado, crédito fiscal, vínculo con la comunidad, innovación (los jóvenes traen ideas frescas), cumplimiento de RSE |
| **Escuela** | Conexión con el mundo real que valida y enriquece el currículo, feedback de empleadores sobre qué capacidades faltan |
| **Comunidad** | Tejido social fortalecido, empresas comprometidas con la educación, jóvenes integrados en la vida productiva antes de graduarse |

#### Residencias de Contribución: Más Allá de la Pasantía

A partir del Horizonte 2, cuando la red de **Centros de la Vida** de PLANREP esté operativa, PLANEDU agrega una modalidad complementaria a las pasantías tradicionales: la **Residencia de Contribución**.

La diferencia es fundamental. En una pasantía, el alumno entra a una empresa como aprendiz — aprende un oficio, observa cómo funciona un negocio, se integra en una estructura productiva existente. En una Residencia de Contribución, el alumno entra a un Nodo de Actividad como **contribuidor**: no tiene jefe, no tiene horario fijo, no está aprendiendo a ser empleado. Está aprendiendo a **generar valor sin que nadie se lo pida**.

Concretamente: un alumno de 16 años puede pasar 8 horas semanales en el Nodo de Actividad de su barrio trabajando en un proyecto comunitario real — una huerta urbana que alimenta al comedor del barrio, un taller de reparación de electrodomésticos para familias vulnerables, un estudio de producción audiovisual que documenta la historia oral del barrio, o un laboratorio de fabricación digital que produce prótesis de bajo costo. El alumno elige su proyecto, define sus objetivos, gestiona su tiempo y evalúa su propio impacto.

Toda la experiencia se documenta en el **Portfolio Ciudadano Único** — el mismo portfolio que lo acompaña desde los 6 años y que acumula evidencia de sus capacidades reales. La diferencia es que ahora el portfolio no solo muestra lo que sabe hacer, sino lo que **eligió hacer por su comunidad sin que nadie le pagara por hacerlo**.

¿Por qué importa esto? Porque estamos preparando a una generación que va a vivir en un mundo donde el empleo formal tal como lo conocemos puede no ser la norma. Un pibe que a los 17 años ya tiene experiencia real de contribución comunitaria autodirigida no necesita que una empresa le dé permiso para ser útil. Ya sabe cómo hacerlo. Ya lo hizo. Y tiene el portfolio que lo demuestra.

Las Residencias de Contribución no reemplazan las pasantías — las complementan. El alumno ideal pasa por ambas experiencias: aprende a trabajar dentro de una estructura (pasantía) y aprende a generar valor fuera de toda estructura (residencia). Las dos capacidades juntas lo hacen **anti-frágil** frente a cualquier futuro económico que venga.

### 13.4 El Knowledge Commons: Todo lo Público es Abierto

Cada peso invertido por el Estado argentino en crear contenido educativo genera un activo que debería pertenecer a todos los argentinos — y a todos los hispanohablantes. PLANEDU establece un principio radical: **todo contenido educativo creado con fondos públicos se publica bajo licencia Creative Commons BY-SA** (atribución + compartir igual).

**TABLA 24: El Knowledge Commons Argentino**

| Componente | Contenido | Licencia | Impacto Esperado |
|---|---|---|---|
| **Biblioteca de las Siete Capacidades** | Programas de estudio, rúbricas, guías docentes, secuencias didácticas | CC BY-SA 4.0 | Cualquier escuela del mundo puede usar y adaptar el currículo argentino |
| **Repositorio de Contenido PAA** | Videos, simulaciones, ejercicios interactivos, evaluaciones — todo lo desarrollado con fondos públicos | CC BY-SA 4.0 | La mayor biblioteca educativa en español del mundo |
| **Portfolio de Maestros Creadores** | Mejores prácticas documentadas, videos de clases modelo, investigaciones pedagógicas | CC BY-SA 4.0 | Formación docente accesible para cualquier país |
| **Datos educativos abiertos** | Resultados agregados y anonimizados, estadísticas de uso de PAA, investigaciones de impacto | Open Data (CC0) | Investigación educativa global beneficiada |
| **Código fuente de la PAA** | Core platform, APIs, herramientas de desarrollo | Licencia open source (MIT o Apache 2.0) | Otros países pueden desplegar su propia versión |

**El valor estratégico:** 500 millones de personas hablan español como lengua nativa. El mercado de contenido educativo en español es enorme y está fragmentado — cada país produce el suyo, muchas veces de baja calidad, muchas veces detrás de paywalls. Si la Argentina crea la mayor biblioteca abierta de contenido educativo de calidad en español, se convierte en el referente educativo del mundo hispanohablante. No por imposición — por generosidad estratégica. El país que regala conocimiento se convierte en el país al que todos miran cuando necesitan aprender.

Esto no es altruismo ingenuo. Es la mejor estrategia de soft power que la Argentina puede ejecutar. Cuesta una fracción de lo que cuesta una embajada, y tiene más impacto que cien campañas de Marca País.

---

## SECCIÓN 14: ANÁLISIS DE RIESGO — QUÉ PUEDE SALIR MAL Y CÓMO LO PREVENIMOS

> *"Un plan que no anticipa sus propios fracasos no es un plan — es una fantasía. PLANEDU anticipa dieciséis maneras de fracasar y tiene una respuesta para cada una."*

Ningún plan de esta magnitud está exento de riesgo. La diferencia entre un plan serio y un plan fantasioso no es la ausencia de riesgos — es la presencia de mitigaciones específicas y triggers de contingencia que se activan automáticamente cuando las cosas no salen como se esperaba. PLANEDU identifica dieciséis riesgos principales y para cada uno define: probabilidad, impacto, mitigación primaria, y el trigger exacto que activa la contingencia.

**TABLA 25: Matriz de Riesgos de PLANEDU — 16 Riesgos Críticos**

| # | Riesgo | Probabilidad | Impacto | Mitigación Primaria | Trigger de Contingencia |
|---|---|---|---|---|---|
| 1 | **Resistencia sindical masiva** — Sindicatos rechazan el Pacto de la Dignidad y convocan paro nacional indefinido | Alta | Alto | Sindicatos como co-arquitectos (Sección 10) + piso salarial elimina causa principal de conflicto + implementación gradual y voluntaria para docentes actuales + representación sindical en ANCE | Si >50% de docentes en paro por >30 días consecutivos → mesa de diálogo de emergencia con mediador internacional (OIT) + congelamiento de implementación en jurisdicciones conflictivas + aceleración en jurisdicciones receptivas |
| 2 | **Captura política de la ANCE** — Un gobierno futuro intenta cooptar la ANCE para fines partidarios, reemplazando directores técnicos por operadores políticos | Media | Crítico | Mandatos escalonados de 6 años (no coincidentes con ciclo electoral) + directores seleccionados por concurso internacional + seguimiento del escalón educativo de PLANPACTO + publicación obligatoria de todas las decisiones | Si el gobierno intenta remover a un director sin causa justificada → activación automática de recurso judicial (la ley de creación de ANCE incluye cláusula de amparo automático) + denuncia pública + intervención del Defensor del Pueblo |
| 3 | **Provincias que se niegan a adoptar** — Más de 5 provincias rechazan firmar el Pacto Bilateral y se niegan a implementar las Siete Capacidades | Alta | Alto | Modelo 70/30 respeta autonomía provincial + Fondo de Convergencia como incentivo financiero poderoso + Pactos Bilaterales negociados individualmente | Si >5 provincias rechazan en 2029 (tranche-2 entrada) → programa piloto solo en provincias dispuestas. Efecto demostración: cuando las provincias piloto muestren resultados superiores, las resistentes se suman (precedente: reforma educativa de Ontario, Canadá) |
| 4 | **Insuficiencia presupuestaria** — Crisis económica o cambio de prioridades gubernamental reduce el presupuesto disponible por debajo del mínimo | Media | Alto | Revisión anual de desembolsos y expansión gradual dentro del marco fiscal de PLANPACTO | Si déficit presupuestario >20% del plan → reducción de velocidad de expansión (menos EdF por año), NUNCA reducción de calidad ni de salarios. Prioridad: mantener lo que ya funciona |
| 5 | **Fracaso de la plataforma AI** — La PAA no alcanza los estándares de calidad necesarios en el plazo previsto, o la tecnología elegida queda obsoleta | Media | Medio | Desarrollo incremental (MVP → iteración) + plataformas internacionales existentes (Khan Academy, Duolingo, etc.) como backup inmediato + arquitectura modular que permite reemplazar componentes | Si PAA no alcanza estándares mínimos en 2029 (tranche-2 entrada) → licencia de plataforma internacional (adaptada al currículo argentino) mientras se mejora la versión nacional. Funcionamiento de EdF no depende de PAA — PAA potencia, no sostiene |
| 6 | **Rechazo de padres al sistema de portfolio** — Familias exigen "notas numéricas" tradicionales y rechazan el portfolio como sistema de evaluación | Media | Medio | Campaña de comunicación desde 2027 (tranche-1) + embajadores de padres en EdF piloto + período de transición con sistema dual (portfolio Y nota numérica equivalente) | Si >40% de familias en encuesta rechazan portfolio → mantener sistema dual (portfolio + nota numérica derivada de rúbricas) por 5 años más. El portfolio se gana la confianza con evidencia, no con imposición |
| 7 | **Fuga de Maestros Creadores al sector privado** — Los mejores docentes formados por PLANEDU son reclutados por empresas privadas o escuelas privadas de élite | Media | Medio | Salarios competitivos con sector privado + bonos por permanencia (3, 5, 7 años) + prestigio profesional (el Maestro Creador es una marca de excelencia) + carrera atractiva con cuatro niveles + año sabático cada 7 años | Si rotación de Maestros Creadores >15% anual → revisión salarial de emergencia + bonos de retención incrementados + encuesta de salida para identificar causas reales |
| 8 | **Oposición política que lo convierte en "batalla cultural"** — Sectores políticos instalan la narrativa de que PLANEDU es "adoctrinamiento" o "ideología" | Alta | Alto | Las Siete Capacidades son transversales y no ideológicas: crear, pensar, comunicar, cuidar, construir, colaborar, conocer. No hay contenido partidario que capturar. Foco permanente en habilidades, no en contenidos | Si oposición logra instalar narrativa → activación de campaña con testimonios reales: padres de EdF, docentes, alumnos mostrando sus portfolios. Desafío público: "Señalá cuál de las Siete Capacidades es ideológica" |
| 9 | **Resistencia universitaria a reforma de formación docente** — Universidades e ISFDs se niegan a modificar sus planes de estudio para alinearse con PLANEDU | Media | Medio | Autonomía universitaria respetada (no se impone) + incentivos financieros fuertes para ISFDs que adopten nuevo plan + ANCE puede certificar Maestros Creadores directamente, creando camino alternativo | Si <50% de ISFDs adoptan nuevo plan en 2031 (tranche-2) → ANCE crea red paralela de formación (Residencias de Transformación como centros autónomos) + certificación directa. Los ISFDs que no se adaptan quedan como opción pero sus egresados no acceden a carrera de Maestro Creador |
| 10 | **Conectividad insuficiente para PAA en zonas rurales** — La infraestructura digital no llega a escuelas rurales o de zonas aisladas, limitando el acceso a la PAA | Alta | Medio | Modo offline robusto de PAA (contenido precargado + sincronización cuando hay conexión) + conectividad pública disponible + Starlink como backup para zonas sin fibra | Si cobertura digital <80% de escuelas en 2031 (tranche-2) → distribución de dispositivos con contenido precargado completo + actualización periódica por USB/SD. La PAA offline funciona al 85% de capacidad |
| 11 | **Deterioro económico general que destruye el presupuesto** — Crisis macroeconómica severa (tipo 2001) que elimina todo espacio fiscal | Media | Crítico | Prioridad educativa en PLANPACTO y revisión de las partidas confirmadas | Si crisis fiscal severa → ANCE prioriza en este orden: (1) salarios docentes de EdF, (2) operación de PAA, (3) formación de Maestros Creadores. Se congela expansión de infraestructura. Se activan créditos de emergencia con organismos internacionales |
| 12 | **Los Maestros Creadores iniciales no alcanzan el estándar** — La primera cohorte de 2.000 docentes no logra el nivel de excelencia esperado después de la Residencia de Transformación | Baja | Alto | Selección rigurosa (tercio superior + evaluación de aptitudes) + Residencia de Transformación intensiva de 12 meses con evaluación continua + mentores experimentados | Si >20% de la cohorte no pasa evaluación final → extensión de Residencia por 6 meses + tutoría individualizada + revisión del programa de formación con panel externo. Nadie se certifica sin alcanzar el estándar |
| 13 | **El sistema dual (EdF + convencionales) crea segregación** — Las Escuelas del Futuro se perciben como "escuelas de élite" y las convencionales como "escuelas de descarte", profundizando la desigualdad | Media | Alto | EdF ubicadas prioritariamente en zonas de ALTA vulnerabilidad (no en barrios ricos) + irradiación obligatoria (cada EdF forma docentes de 10 escuelas vecinas) + PAA disponible para TODO el sistema | Si brecha de resultados entre EdF y convencionales crece >30% en 2031 (tranche-2) → acelerar programa de irradiación + asignar más recursos del Fondo de Convergencia a escuelas convencionales + meta: 50% de escuelas convencionales adoptan al menos 3 de las 7 Capacidades en 2034 (tranche-3) |
| 14 | **Cambio de gobierno abandona PLANEDU** — Un nuevo gobierno decide desmantelar PLANEDU por razones políticas, presupuestarias o ideológicas | Alta | Crítico | ANCE autárquica con blindaje legal (ley especial y presupuesto auditado) + resultados tan visibles y medibles que abandonar PLANEDU tenga costo político prohibitivo + comunidad de Maestros Creadores organizada como grupo de presión cívica | Si nuevo gobierno intenta desmantelar → movilización de la comunidad de Maestros Creadores + padres de alumnos de EdF + visibilidad internacional (OCDE, UNESCO, BID como aliados) + recurso judicial por violación de ley de ANCE + publicación de datos comparativos (resultados EdF vs. convencionales) para que la sociedad vea qué se pierde |
| 15 | **Brecha de lectura demasiado profunda para la PAA sola** — El motor de lectura adaptativo no logra recuperar a estudiantes con analfabetismo funcional severo (3+ años por debajo del nivel) | Alta | Alto | Motor "Leer para Encender" con tecnología adaptativa + repetición espaciada + gamificación + sistema de umbrales + programa familiar "Encender en Casa" + contenido multi-género en español argentino | Si <50% de los estudiantes por debajo del nivel se recuperan dentro de 24 meses → despliegue de tutores humanos de lectura (1 cada 15 estudiantes en nivel crítico) como complemento de PAA + extensión del período intensivo de Leer para Encender + revisión del algoritmo adaptativo con panel de expertos en lectoescritura |
| 16 | **Emprendimientos estudiantiles generan responsabilidad legal/financiera** — Accidentes, deudas, conflictos legales o fraude en los emprendimientos reales de estudiantes de 14+ años | Media | Medio | Marco legal simplificado "Micro-Emprendimiento Educativo" + seguro obligatorio + supervisión de Maestro Creador + mentoría de Maestros de Oficio PLANREP + límites de capital y operación | Si ocurre un incidente de responsabilidad → seguro cubre daños + revisión del marco legal dentro de 30 días + suspensión temporal del tipo de emprendimiento afectado pendiente revisión + mediación PLANJUS para disputas |

**Nota sobre el diseño de contingencias:** Cada trigger de contingencia tiene un responsable asignado (el Directorio de ANCE, un equipo de crisis específico, o una combinación), un plazo de activación (72 horas para contingencias operativas, 30 días para contingencias estratégicas), y un protocolo documentado que no depende de la buena voluntad del funcionario de turno. La automaticidad de las contingencias es la mejor defensa contra la inercia institucional.

---

## SECCIÓN 15: RESPUESTA A CRÍTICAS ANTICIPADAS — LO QUE VAN A DECIR Y POR QUÉ SE EQUIVOCAN

> *"Si nadie critica tu plan, tu plan no cambia nada. PLANEDU va a ser criticado desde todos los ángulos — y tiene respuesta para cada uno."*

Un plan que solo convence a los que ya estaban convencidos no sirve. PLANEDU necesita responder a las objeciones de los escépticos, los opositores, los gradualistas, los fiscalistas, los sindicalistas, los nacionalistas, los progresistas, y los que simplemente creen que nada puede cambiar en la Argentina. Las doce críticas más probables están anticipadas y respondidas.

**TABLA 26: Respuesta a Críticas Anticipadas**

| # | Crítica | Quién la Hace | Respuesta | Evidencia / Sección de Referencia |
|---|---|---|---|---|
| 1 | **"Es ideológico / es adoctrinamiento"** | Oposición política, sectores conservadores, medios afines | Las Siete Capacidades son habilidades humanas universales: crear, pensar, comunicar, cuidar, construir, colaborar, conocer. No hay contenido partidario, no hay doctrina, no hay ideología. Cualquier gobierno, de cualquier signo político, debería querer ciudadanos que piensen con rigor, creen con belleza y cuiden con empatía. El desafío está abierto: señalá cuál de las siete es ideológica. | Sección 4 — Las Siete Capacidades. Validación internacional: estas capacidades coinciden con los marcos de competencias de la OCDE, UNESCO, y los sistemas educativos de Finlandia, Singapur y Canadá |
| 2 | **"Es demasiado caro"** | Fiscalistas, economistas y familias | La expansión cuesta entre USD 2.050M y USD 10.280M anuales según la etapa. Publicamos los costos, los resultados y el financiamiento de cada avance. La estimación bruta a veinte años requiere validar beneficios y posibles solapamientos. | Sección 11, Tablas 13–17 |
| 3 | **"Los sindicatos lo van a bloquear"** | Analistas políticos, periodistas, escépticos | PLANEDU no enfrenta a los sindicatos — los incorpora como co-arquitectos. El piso salarial indexado elimina la causa principal de conflicto. El mérito se suma a la antigüedad, no la reemplaza. Los sindicatos tienen un asiento en el Directorio de ANCE. La oferta es tan buena que la resistencia racional es mínima. | Sección 10 — El Pacto de la Dignidad |
| 4 | **"Las provincias no van a aceptar"** | Federalistas, gobernadores, constitucionalistas | El Modelo 70/30 respeta la autonomía provincial (Art. 5 CN). El Fondo de Convergencia incentiva la adopción sin imposición. Los Pactos Bilaterales se negocian individualmente. Las provincias que no quieren participar no están obligadas — pero ven cómo las que participan mejoran, y la presión ciudadana hace el resto. | Sección 12 — Modelo 70/30 y Fondo de Convergencia |
| 5 | **"La AI va a reemplazar a los docentes"** | Docentes, sindicatos, humanistas preocupados | Lo opuesto. La AI reemplaza la parte mecánica del trabajo docente (transmisión de información, corrección de ejercicios rutinarios, diagnóstico de lagunas) y potencia la parte humana (mentoría, inspiración, contención emocional, diseño de experiencias). El docente no pierde — gana prestigio, gana tiempo, gana herramientas. El Maestro Creador es más valioso CON AI que sin ella, no menos. | Pilar II — AI como Co-Tutor |
| 6 | **"Aprendizaje por Dominio es injusto — los pobres van más lento"** | Progresistas, organizaciones de derechos sociales | El sistema actual es lo injusto: aprueba con 4 (sin saber nada) y avanza sin haber aprendido. Eso no es igualdad — es la peor estafa que les hacemos a los pibes pobres. Aprendizaje por Dominio + AI co-tutor + atención personalizada garantiza que TODOS lleguen, a su ritmo. El pobre no avanza "más lento" — avanza con más apoyo. Y cuando llega, llega de verdad. | Sección 4.3 — Aprendizaje por Dominio. Evidencia: Bloom (1984) demostró que con tutoría personalizada el 98% de los estudiantes alcanza el nivel que solo el 20% alcanza en clases masivas |
| 7 | **"El portfolio es subjetivo"** | Tradición evaluativa, padres acostumbrados a notas numéricas | El examen tradicional es más subjetivo de lo que parece: depende de qué preguntas elige el docente, de cómo las corrige, y de la suerte del alumno ese día. El portfolio + rúbricas públicas + evaluación por pares + evaluación externa de ANCE = sistema con más triangulación y transparencia que un examen donde aprobás memorizando la noche anterior. Además: ¿qué prefiere un empleador? ¿Un 7 en una materia que no sabe qué significa, o un portfolio que muestra exactamente qué puede hacer esa persona? | Sección 4.4 — Creación como Evaluación |
| 8 | **"No se puede reformar todo a la vez"** | Gradualistas, burócratas, consultores de la cautela | Exacto. Y PLANEDU no reforma todo a la vez. Crea un modelo alternativo (500 Escuelas del Futuro) que DEMUESTRA que funciona. El resto del sistema adopta gradualmente por efecto demostración, no por imposición. Primero 50, después 200, después 500. En ningún momento se obliga a las 50.000 escuelas existentes a cambiar de un día para el otro. La irradiación es orgánica: los docentes ven, los padres ven, los alumnos ven, y piden más. | Sección 6 (Pilar III) + Sección 17 (cronograma por fases) |
| 9 | **"Bilingüismo es imperialismo cultural"** | Nacionalistas, sectores de izquierda cultural | Hablar inglés no es renunciar al español. Es acceder al 95% del conocimiento científico publicado, al mercado laboral global, y a la posibilidad de exportar cultura argentina al mundo. Gardel en inglés sigue siendo Gardel. Borges escribía en los dos idiomas y nadie lo acusó de imperialista. Además, PLANEDU incluye un tercer idioma que puede ser quechua, guaraní, mapuzugun o wichí — eso sí que es soberanía cultural. | Pilar IV — Bilingüismo Universal |
| 10 | **"¿Y las universidades?"** | Académicos, rectores, comunidad universitaria | PLANEDU no reforma universidades — la autonomía universitaria tiene rango constitucional y PLANEDU la respeta. Lo que sí hace: reforma la formación docente (ISFDs + certificación ANCE), crea incentivos para que las universidades participen voluntariamente en la formación de Maestros Creadores, y — lo más importante — produce egresados secundarios tan bien formados que las universidades van a tener que subir su nivel para estar a la altura. | Sección 7.2 |
| 11 | **"Los vouchers de Chile fracasaron, esto es lo mismo"** | Izquierda educativa, defensores de la escuela pública | PLANEDU NO propone vouchers. El financiamiento sigue siendo público, directo, estatal. No hay mecanismo de mercado que permita a las familias "elegir" escuela con dinero público. Lo que cambia es QUÉ se enseña (Siete Capacidades) y CÓMO se evalúa (portfolio + dominio). La escuela pública no se debilita — se fortalece hasta ser la mejor opción. Las privadas subvencionadas deben adoptar los mismos estándares o perder el subsidio. | Sección 2.2 + Sección 13 |
| 12 | **"Finlandia tardó 30 años, esto propone 15"** | Escépticos, académicos comparativistas | Finlandia empezó en 1972 sin internet, sin AI, sin 50 años de investigación educativa acumulada, sin evidencia de qué funciona y qué no. Argentina en 2026 tiene Khan Academy, tiene GPT, tiene décadas de estudios de Heckman, Bloom, Dweck, Wiliam y cien más. Tiene los errores de Chile, de Corea, de Singapur como lecciones. No empezamos de cero en conocimiento — empezamos de cero en voluntad. Y con voluntad + conocimiento + tecnología, 15 años son suficientes para la demostración. La transformación sistémica completa puede llevar 25-30 años — pero los primeros resultados medibles aparecen en 5. | Sección 2.4 + Sección 17 (cronograma) |
| 13 | **"Tres horas de academia no alcanzan — los chicos van a salir sin saber"** | Padres preocupados, educadores tradicionales, opinión pública | Alpha School en Estados Unidos logra que sus alumnos estén en el top 1-2% nacional con solo **2 horas** de academias adaptativas comprimidas. PLANEDU usa 3 horas — un 50% más — con un blend más rico: IA adaptativa con repetición espaciada + sesiones socráticas guiadas por Maestros Creadores. La evidencia es inequívoca: no es la **cantidad** de horas académicas lo que determina los resultados, es la **calidad y la personalización**. Un alumno haciendo 3 horas de aprendizaje individualizado, adaptativo, con feedback inmediato y repetición espaciada domina más contenido que un alumno haciendo 5 horas de escucha pasiva. Y las 5 horas liberadas no se pierden — se dedican a talleres, proyectos y emprendimientos donde se aplican y profundizan las capacidades académicas en contextos reales. El chico que calcula el presupuesto de su emprendimiento está haciendo matemáticas. El que escribe el guión de un documental está haciendo lengua. El que lee los planos de carpintería está leyendo. El Modelo 3+5 no reduce la academia — la potencia distribuyéndola en la vida real. | Sección 2.5 (Alpha School) + Sección 4.6 (Modelo 3+5) |

---

## SECCIÓN 16: ESTRATEGIA DE COMUNICACIÓN — CÓMO SE CONSTRUYE APOYO Y SE DEFIENDE EL PROGRAMA

> *"El mejor plan del mundo fracasa si nadie lo entiende, nadie lo quiere, y nadie lo defiende. La comunicación no es un anexo de PLANEDU — es un pilar invisible."*

La reforma educativa más ambiciosa de la historia argentina no sobrevive sin apoyo popular sostenido. Y el apoyo popular no se construye con publicidad — se construye con narrativa, con evidencia visible, con embajadores creíbles, y con la valentía de mostrar los fracasos además de los éxitos.

### 16.1 La Narrativa Central

**"La educación que merecemos"** — Tres palabras que le hablan a cada argentino, sin importar su partido, su clase social, ni su ideología. Porque todos — absolutamente todos — saben que la educación que tienen no es la que merecen. El obrero lo sabe porque ve que su hijo sale del colegio sin saber nada útil. El profesional lo sabe porque compara con lo que ve en el mundo. El docente lo sabe porque pelea todos los días contra un sistema que no lo deja enseñar bien. El pibe lo sabe porque se aburre en un aula que no le importa.

La narrativa no es técnica. No es política. Es **personal**. Cada argentino tiene una experiencia escolar — y la mayoría sabe, en algún lugar, que podría haber sido mejor. PLANEDU conecta con esa intuición y la convierte en acción.

**Tres mensajes centrales:**

| Mensaje | Audiencia Principal | Canal Preferido | Emoción que Activa |
|---|---|---|---|
| **"Tu hijo merece más"** | Padres y madres (especialmente de sectores populares) | Redes sociales, radio, TV abierta, WhatsApp | Protección, indignación constructiva, esperanza |
| **"Los docentes merecen más"** | Docentes, sindicatos, opinión pública | Medios especializados, redes docentes, eventos presenciales | Reconocimiento, dignidad, orgullo profesional |
| **"Argentina puede ser la mejor"** | Jóvenes, empresarios, diáspora, comunidad internacional | Redes sociales, prensa internacional, eventos TEDx, documentales | Ambición, orgullo nacional, visión de futuro |

### 16.2 Embajadores del Cambio

La comunicación institucional no alcanza. Los mensajes más poderosos vienen de personas reales — docentes, padres, alumnos — que viven la transformación y la cuentan con sus palabras.

**TABLA 27: Red de Embajadores PLANEDU**

| Tipo de Embajador | Quiénes Son | Cantidad Objetivo | Rol Comunicacional | Plataforma |
|---|---|---|---|---|
| **Maestros Creadores** | Los 500-2.000 mejores docentes del país, formados por PLANEDU | 500 (2029 (tranche-2 entrada)), 2.000 (2033 (tranche-3)) | Hablan desde la experiencia: "Esto es lo que cambió en mi aula, en mis alumnos, en mi vida" | Redes sociales personales + canal PLANEDU + medios + charlas en escuelas convencionales |
| **Padres Embajadores** | Madres y padres de alumnos de Escuelas del Futuro | 200 (2029 (tranche-2 entrada)), 1.000 (2033 (tranche-3)) | Hablan desde el corazón: "Esto es lo que mi hijo puede hacer ahora — mirá su portfolio" | WhatsApp groups, radio local, TV, redes sociales |
| **Alumnos Embajadores** | Estudiantes de 14-18 años de Escuelas del Futuro | 100 (2030 (tranche-2)), 500 (2033 (tranche-3)) | Hablan desde la creación: muestran sus proyectos, sus portfolios, sus pasantías. Son la prueba viviente | TikTok, Instagram, YouTube, festivales de innovación |
| **Directores de EdF** | Los líderes de las 500 Escuelas del Futuro | 50 (2029 (tranche-2 entrada)), 200 (2033 (tranche-3)) | Hablan desde los datos: resultados, comparaciones, lecciones aprendidas, transparencia total | Conferencias, publicaciones académicas, medios especializados, Tablero público |
| **Aliados internacionales** | Expertos en educación, organizaciones internacionales (OCDE, UNESCO, BID), académicos | 20-50 | Validan desde la evidencia: "Lo que Argentina está haciendo es innovador, riguroso, y funciona" | Prensa internacional, informes técnicos, visitas a EdF |

### 16.3 Build in Public: Transparencia Radical

Inspirado en el Tablero Nacional de PLANISV, PLANEDU adopta el principio de **Build in Public** — construir en público, mostrando todo: lo que funciona, lo que falla, lo que se ajusta, lo que se aprende.

**TABLA 28: Instrumentos de Transparencia PLANEDU**

| Instrumento | Contenido | Frecuencia | Audiencia | Plataforma |
|---|---|---|---|---|
| **Tablero Nacional PLANEDU** | KPIs de cada Escuela del Futuro: resultados de portfolio, bienestar estudiantil, progreso en Siete Capacidades, presupuesto, satisfacción | Tiempo real (actualización mensual) | Todo el público | Web pública + app móvil |
| **Informe "Sin Filtro"** | Reporte trimestral honesto: qué salió bien, qué salió mal, qué se cambió, qué se aprendió | Trimestral | Ciudadanía, medios, academia, sindicatos | Publicación digital + conferencia de prensa |
| **Serie documental "Escuelas del Futuro"** | Cámaras dentro de las EdF desde el día uno. Formato realidad — no propaganda. Muestra los conflictos, los errores, las frustraciones, además de los éxitos | Semanal (temporadas de 20 capítulos) | Público general | TV pública + plataformas de streaming + YouTube |
| **Foro abierto mensual** | Sesión pública donde el Directorio de ANCE responde preguntas de cualquier ciudadano — sin filtro, sin guion | Mensual | Ciudadanía | Streaming en vivo + grabación disponible |
| **Publicación de datos abiertos** | Todos los datos educativos de PLANEDU: anonimizados, estructurados, descargables, reutilizables | Continua | Investigadores, periodistas de datos, sociedad civil | Portal de datos abiertos de ANCE |

La transparencia no es solo un valor ético — es una estrategia de supervivencia. Un programa que publica sus propios fracasos es un programa al que no le pueden inventar fracasos. Un programa que muestra sus datos es un programa al que no le pueden fabricar datos alternativos. La transparencia desarma a los críticos de mala fe y fortalece a los críticos de buena fe — que son los que ayudan a mejorar.

### 16.4 Counter-Narrative Defense: Defensa Activa de la Narrativa

PLANEDU va a ser atacado. Es inevitable. La pregunta no es si habrá ataques sino cuáles serán y cómo se responde. El equipo de comunicación de ANCE incluye una unidad de **Defensa Narrativa** con capacidad de respuesta en menos de 4 horas.

**TABLA 29: Ataques Anticipados y Respuestas**

| Ataque Anticipado | Canal Probable | Respuesta Preparada | Formato de Respuesta |
|---|---|---|---|
| "Esto es adoctrinamiento" | TV, redes, legisladores opositores | "Acá están las Siete Capacidades. Crear. Pensar. Comunicar. Cuidar. Construir. Colaborar. Conocer. ¿Cuál es la ideológica? Esperamos." | Video de 60 segundos con alumnos de EdF mostrando sus creaciones + hilo de datos en redes |
| "Esto es una estafa que cuesta fortunas" | Medios económicos, analistas fiscales | Tablero público con cada peso ejecutado. Comparación: costo de PLANEDU vs. costo de NO educar. Datos de Heckman, Hanushek, OCDE. | Infografía + artículo técnico + entrevista con economista independiente |
| "Las escuelas del futuro son escuelas de élite para pocos" | Sectores progresistas, medios opositores | Mapa interactivo: dónde están las 500 EdF. 80% en zonas de alta vulnerabilidad. Perfil socioeconómico de los alumnos: 70% de hogares de ingresos bajos y medios-bajos. | Mapa + testimonios de familias + datos demográficos |
| "Los docentes no están preparados para esto" | Sectores conservadores, medios tradicionales | Perfil de los Maestros Creadores: selección rigurosa, 5 años de formación, salarios competitivos, evaluación continua. Comparación con estándares internacionales. | Perfiles de Maestros Creadores + videos de clases + datos de formación |
| "El sistema educativo no se cambia así" | Académicos escépticos, burocracia educativa | "Tenés razón: no se cambia así. Se cambia con 500 escuelas que demuestran que se puede. Vení a verlas." Invitación abierta a visitar cualquier EdF. | Programa de puertas abiertas + estudios de impacto publicados |
| "Es un negociado con las empresas de tecnología" | Sectores de izquierda, anti-corporativos | Código fuente de la PAA: público, auditable, open source. Cualquier persona puede verificar que no hay vendor lock-in. Todas las licitaciones publicadas en tiempo real. | Repositorio de código + portal de transparencia de licitaciones |

---

## SECCIÓN 17: IMPLEMENTACIÓN DETALLADA — CRONOGRAMA CON KPIs, TRIGGERS Y CONTINGENCIAS

> *"Un plan sin cronograma es un deseo. Un cronograma sin KPIs es una mentira. KPIs sin contingencias es soberbia. PLANEDU tiene los tres."*

### Fase 1: Siembra (2027-2028 (tranche-1))

La fase de siembra no produce resultados visibles para el público — pero es la fase que determina si todo lo demás funciona. Se crean las instituciones, se forman las personas, se diseñan los instrumentos, y se construyen los primeros espacios físicos. Si esta fase falla, todo lo que sigue es castillo de arena.

**TABLA 30: Fase 1 — Hitos, KPIs y Contingencias**

| Hito | KPI Específico | Target | Responsable | Trigger de Contingencia | Contingencia |
|---|---|---|---|---|---|
| Preparación de la ANCE | Unidad técnica del Ministerio de Educación en operación | 2027 (tranche-1), Semestre 1 | Poder Ejecutivo | Si se demora el proyecto de ley | El equipo ministerial sostiene la alfabetización y la asistencia. La autarquía requiere evaluación del piloto y ley posterior. |
| Diseño del Directorio de ANCE | Bases del concurso para nueve cargos | 2027 (tranche-1), Semestre 2 | Equipo técnico y autoridades educativas | Si falta la ley | La designación queda diferida hasta la habilitación legal posterior al piloto. |
| Diseño del currículo de Siete Capacidades | Documento publicado con estándares de dominio por nivel | 2028 (tranche-1), Semestre 1 | Equipo ministerial + equipo interdisciplinario (40-60 personas) | Si retraso >6 meses → | Equipo de emergencia: 20 consultores internacionales (Finlandia, Singapur, Canadá) refuerzan diseño |
| Selección Maestros Creadores (cohorte fundacional) | 2.000 docentes seleccionados del tercio superior | 2027-2028 (tranche-1) | Equipo ministerial + ISFDs asociados | Si <1.500 candidatos cumplen estándar → | Ampliar convocatoria a profesionales de otras áreas con vocación docente + programa puente de formación pedagógica |
| Residencia de Transformación | 2.000 docentes completaron 12 meses intensivos | 2028 (tranche-1) | Equipo ministerial + 10 centros de formación designados | Si >20% abandona → | Revisar condiciones (carga, salario durante residencia, apoyo familiar) + incrementar beca |
| Diseño de 50 Escuelas del Futuro | 50 proyectos arquitectónicos completados | 2027 (tranche-1) | Equipo ministerial + estudios de arquitectura (concurso) | Si retrasos en diseño → | Usar 3 modelos estándar adaptables (urbano, suburbano, rural) en vez de 50 diseños únicos |
| Inicio construcción/adaptación 50 escuelas | 50 sitios en obra o adaptación activa | 2028 (tranche-1) | Equipo ministerial + empresas constructoras + gobiernos provinciales | Si retrasos de obra → | Priorizar adaptación de escuelas existentes (30) sobre construcción nueva (20). Más rápido, más barato |
| Prototipo PAA | Versión beta funcional en 5 escuelas piloto | 2028 (tranche-1), Semestre 2 | Equipo técnico ministerial + empresas tech contratadas | Si tecnología no funciona → | Usar plataformas internacionales (Khan Academy, etc.) adaptadas al currículo como puente |
| Firma de primeros Pactos Bilaterales | 6-8 provincias firmaron | 2027-2028 (tranche-1) | Equipo ministerial + gobernadores | Si <4 provincias firman → | Concentrar en las que firmaron + intensificar incentivos del Fondo de Convergencia |
| Campaña nacional de comunicación | 70% de la población conoce PLANEDU (encuesta) | 2028 (tranche-1) | Equipo ministerial + agencia de comunicación | Si <50% conoce → | Intensificar campaña + reclutar embajadores de alto perfil + pauta en medios masivos |

### Fase 2: Demostración (2029-2031 (tranche-2))

La fase de demostración es la más importante de todo el programa. Si las primeras 50 Escuelas del Futuro funcionan — si los chicos aprenden más, si los docentes están mejor, si los padres están contentos, si los datos lo muestran — entonces PLANEDU es imparable. Si fallan, el programa está en riesgo existencial. Por eso la Fase 2 combina ambición con honestidad brutal: se mide todo, se publica todo, y se ajusta en tiempo real.

**TABLA 31: Fase 2 — Hitos, KPIs y Contingencias**

| Hito | KPI Específico | Target | Responsable | Trigger de Contingencia | Contingencia |
|---|---|---|---|---|---|
| 50 Escuelas del Futuro operativas | Todas funcionando a régimen completo (14 hs/día, 350 días/año) | 2029 (tranche-2 entrada) | ANCE + directores de EdF | Si <40 operativas → | Escalonar apertura: 40 en 2029 (tranche-2 entrada), 10 en 2029 (tranche-2 entrada).5. No abrir escuelas que no estén listas |
| 5.000 Maestros Creadores activos | 2.000 en EdF + 3.000 formados y activos en sistema convencional | 2031 (tranche-2) | ANCE | Si <3.000 → | Acelerar Residencia de Transformación: abrir 5 centros de formación adicionales + programa intensivo de 9 meses (en vez de 12) para cohortes de emergencia |
| PAA v1.0 lanzada | Plataforma operativa en las 50 EdF, con AI co-tutor funcional | 2029 (tranche-2 entrada) | Equipo técnico ANCE | Si PAA no está lista → | Plataformas internacionales como backup inmediato (Khan Academy + Duolingo + herramientas de AI generativa adaptadas) |
| Primera evaluación de impacto | Diferencia medible en Siete Capacidades entre alumnos de EdF vs. convencionales | 2030 (tranche-2) | ANCE + evaluadores externos independientes (contratados por concurso) | Si diferencia no significativa → | Revisión profunda del modelo con panel externo internacional (10 expertos). Ajuste antes de expandir |
| Programa bilingüismo operativo | Inmersión desde 4 años en todas las EdF; nivel A2 medible en alumnos de 8 años | 2031 (tranche-2) | ANCE + coordinadores de bilingüismo | Si docentes bilingües insuficientes → | AI como tutor de inglés (conversacional) + docentes nativos por videoconferencia desde países anglófonos + programa de voluntariado con Fulbright/British Council |
| Comedores PLANISV | 50% de EdF con comida de origen local (cadenas cortas) | 2031 (tranche-2) | ANCE + coordinación con PLANISV | Si cadena de suministro insuficiente → | Complementar con proveedores convencionales manteniendo estándares nutricionales mínimos. Priorizar huertos escolares propios |
| Expansión de Pactos Bilaterales | 16-18 provincias firmaron | 2031 (tranche-2) | ANCE | Si <12 → | Concentrar recursos en provincias comprometidas. Publicar comparación de resultados para generar presión ciudadana en las rezagadas |
| Tablero público operativo | Datos de cada EdF disponibles en tiempo real para cualquier ciudadano | 2029 (tranche-2 entrada) | ANCE + equipo de datos | Si retrasos → | Versión simplificada (PDF mensual por escuela) mientras se desarrolla plataforma completa |

### Fase 3: Irradiación (2031-2038 (tranche-3 maduración))

Si la Fase 2 demuestra que el modelo funciona, la Fase 3 lo escala. De 50 escuelas a 500. De 5.000 Maestros Creadores a 25.000. De una plataforma piloto a una plataforma nacional. Y — crucialmente — de un modelo alternativo a un modelo que empieza a transformar todo el sistema por efecto demostración.

**TABLA 32: Fase 3 — Hitos, KPIs y Contingencias**

| Hito | KPI Específico | Target | Responsable | Trigger de Contingencia | Contingencia |
|---|---|---|---|---|---|
| 500 Escuelas del Futuro | Todas operativas, distribuidas en 24 provincias | 2038 (tranche-3 maduración) | ANCE + gobiernos provinciales | Si ritmo <40 nuevas/año → | Priorizar calidad sobre cantidad. 300 EdF excelentes > 500 EdF mediocres |
| 25.000 Maestros Creadores | Activos en EdF + irradiación al sistema convencional | 2036 (tranche-3 maduración) | ANCE | Si <15.000 → | Revisar pipeline de formación: abrir más centros, reducir residencia a 9 meses para docentes experimentados, crear track acelerado |
| PAA disponible para todo el sistema | 12M de estudiantes con acceso (EdF + escuelas convencionales) | 2033 (tranche-3) | ANCE + equipo técnico | Si cobertura <60% → | Conectividad como bottleneck: intensificar modo offline + alianza con operadores de telecomunicaciones + Starlink para zonas rurales |
| Resultados PISA | Argentina top 40 mundial con cohortes que incluyen alumnos de EdF | 2034 (tranche-3) (PISA se toma cada 3 años) | ANCE + Ministerio de Educación | Si no hay mejora significativa → | Panel diagnóstico internacional + revisión de currículo + intensificación de formación docente |
| Salario docente convergiendo | Docentes EdF al 100% del target (~USD 1.500-4.000/mes según nivel); sistema convencional al 50% del target | 2036 (tranche-3 maduración) | ANCE + Ministerio de Educación + sindicatos | Si brecha salarial persiste → | Acelerar con Fondo de Convergencia + presión presupuestaria + publicación de comparación salarial internacional |
| Bilingüismo | 50% de alumnos de 16 años en EdF alcanzan nivel B2 de inglés | 2034 (tranche-3) | ANCE | Si <30% → | Intensificar inmersión: 40% del tiempo en inglés (en vez de 30%) + AI conversacional obligatoria 30 min/día + programa de intercambio virtual con escuelas anglófonas |
| Irradiación al sistema convencional | 30% de escuelas convencionales adoptaron al menos 3 de las 7 Capacidades voluntariamente | 2036 (tranche-3 maduración) | ANCE + direcciones provinciales de educación | Si <15% → | Publicar comparación de resultados EdF vs. convencionales + ofrecer programa de adopción con financiamiento + PAA gratuita como incentivo |
| Exportación PAA | 2+ países adoptando o piloteando PAA | 2034 (tranche-3) | ANCE + Cancillería | Si no hay demanda internacional → | Foco en calidad doméstica. La exportación es bonus, no objetivo primario |

### Fase 4: Transformación Sistémica (2036-2041 (Visión 2040+))

**TABLA 33: Fase 4 — Hitos de Transformación Nacional**

| Hito | KPI Específico | Target | Trigger de Contingencia | Contingencia |
|---|---|---|---|---|
| Siete Capacidades como marco nacional | 70% de las escuelas argentinas (públicas y privadas subvencionadas) operan con las Siete Capacidades | 2041 (Visión 2040+) | Si <50% → | Legislación que establece Siete Capacidades como marco obligatorio para escuelas con financiamiento público. Plazo de adaptación: 5 años adicionales |
| 100.000+ Maestros Creadores | Masa crítica que transforma la profesión | 2041 (Visión 2040+) | Si <50.000 → | Crear programa express para docentes experimentados: certificación ANCE basada en portfolio + evaluación, sin residencia completa |
| Tasa de graduación secundaria ≥85% | Medida por INDEC + ANCE | 2041 (Visión 2040+) | Si <75% → | Intensificar programas de retención: becas, comedores, transporte, acompañamiento psicosocial en zonas de mayor deserción |
| Argentina top 20 mundial en educación | Medido por PISA + indicadores propios de Siete Capacidades | 2041 (Visión 2040+) | Si entre puesto 20-30 → | Revisión de modelo con benchmark contra top 10. Ajuste fino, no reformulación |
| Bilingüismo funcional generalizado | 70% de alumnos de 16 años a nivel B2+ de inglés en todo el sistema | 2041 (Visión 2040+) | Si <50% → | Inmersión desde sala de 3 + AI como tutor principal de inglés para escuelas sin docentes bilingües |
| PAA en 10+ países | Plataforma exportada y operativa en al menos 10 países hispanohablantes | 2041 (Visión 2040+) | Si <5 países → | Alianza con BID/UNESCO para distribución + licenciamiento gratuito para países de bajos ingresos |
| Profesión docente entre las 3 más prestigiosas | Medido por encuestas de percepción social (como Gallup) | 2041 (Visión 2040+) | Si fuera del top 5 → | Incrementar salarios + campaña de prestigio + programa de reconocimiento nacional anual con visibilidad máxima |
| PLANEDU autofinanciable | Ingresos por exportación de PAA + eficiencias del sistema cubren >30% del costo incremental | 2041 (Visión 2040+) | Si <15% → | No es crítico — el financiamiento principal es presupuestario. La autofinanciación es deseable, no necesaria |

---

## SECCIÓN 19: LOS FIDEICOMISOS Y LA EDUCACIÓN — APRENDER PARTICIPANDO EN EL FUTURO

> *"No les enseñamos sobre los fideicomisos para que los entiendan. Les enseñamos participando en su gobernanza — para que los hagan mejores."*

Hay una tentación pedagógica que PLANEDU rechaza de raíz: enseñar el futuro como si fuera un tema más del programa. Poner "Fideicomisos de Propósito Perpetuo" en una diapositiva, tomar un examen de opción múltiple, y seguir adelante. Eso es exactamente lo que el sistema viejo haría — y exactamente lo que no funciona. No se puede enseñar gobernanza ciudadana desde un banco. Se aprende gobernando.

Los Fideicomisos de Propósito Perpetuo — las estructuras autónomas que poseen infraestructura energética, de suelo, digital, de vivienda — son probablemente la innovación institucional más importante del proyecto ¡BASTA!. Son los que generan los retornos que financian el DNP. Son los que hacen posible que la productividad colectiva se distribuya como dividendo ciudadano en vez de concentrarse como ganancia privada. Y son, por diseño, gobernados por la ciudadanía a través de Paneles Ciudadanos. Si PLANEDU no prepara a cada argentino para participar en esa gobernanza — con rigor, con criterio, con comprensión profunda de las consecuencias de cada decisión — entonces los fideicomisos se degradan en una generación. La educación no es preparación para el futuro. La educación *es* participación en el diseño del futuro.

PLANEDU integra los fideicomisos en la experiencia educativa a través de la capacidad COLABORAR — no como contenido teórico sino como práctica vivida:

**A los 14-15 años:** Los estudiantes estudian la estructura de los fideicomisos locales como caso de análisis en CONOCER. Entienden de dónde salen los retornos, cómo se distribuyen, qué decisiones de gobernanza los afectan. Usan datos reales — no simulaciones abstractas — de los fideicomisos de su provincia. El fideicomiso de energía solar de Chaco, el fideicomiso de suelo vivo de Entre Ríos, el fideicomiso de infraestructura digital de Mendoza. Cada caso es distinto. Cada caso enseña algo distinto sobre la relación entre propiedad colectiva, retorno y responsabilidad.

**A los 16 años:** Cada Escuela del Futuro organiza un Panel Ciudadano de Futuro Económico simulado — pero con datos reales. Los estudiantes, elegidos por sorteo (exactamente como en un Panel Ciudadano real), reciben informes sobre el estado de los fideicomisos de su provincia, escuchan presentaciones de los administradores fiduciarios, deliberan sobre opciones de inversión y distribución, y emiten recomendaciones. El formato replica exactamente el formato de los Paneles Ciudadanos adultos. Los estudiantes aprenden a deliberar — a escuchar argumentos que no comparten, a cambiar de opinión cuando la evidencia lo justifica, a buscar consenso sin renunciar a sus convicciones. Es la capacidad COLABORAR llevada a su máxima expresión cívica.

**A los 17 años y en adelante:** Los estudiantes más avanzados participan en Paneles Ciudadanos reales como observadores con voz (Horizonte 2 en adelante). No votan — observan, preguntan, registran. Algunos son seleccionados por sorteo como panelistas plenos en paneles juveniles que deliberan sobre temas específicos: ¿cómo deberían invertirse los retornos del fideicomiso de energía en la próxima década? ¿Qué porcentaje del DNP provincial debería destinarse a infraestructura educativa? La deliberación es real. Las recomendaciones llegan a los órganos de gobernanza. Los jóvenes ven que su voz tiene consecuencias.

Cada una de estas participaciones queda documentada en el Portfolio Ciudadano Único del estudiante. No como nota ni como crédito — como evidencia de capacidad cívica verificada. El mismo portfolio que nació cuando ese estudiante tenía seis años y dibujó su primer dibujo en la Escuela del Futuro ahora registra que deliberó sobre la distribución de retornos de fideicomisos con ciudadanos adultos — y que lo hizo con rigor, con empatía y con criterio.

La educación no prepara para el futuro. La educación *es* el futuro — construyéndose en tiempo real, con las manos y las mentes de cada generación.

---

## SECCIÓN 20: EL PORTFOLIO CIUDADANO ÚNICO — DE LA ESCUELA A LA VIDA

> *"No hay dos portfolios. Hay uno solo que crece con vos — desde el primer dibujo en la escuela hasta la última contribución a tu comunidad."*

Hay una fractura silenciosa que atraviesa la vida de todo argentino: lo que hiciste en la escuela no existe para el mundo adulto. Tu portfolio escolar — si es que tenés uno — se archiva, se pierde, se ignora. Y cuando entrás al mundo del trabajo, arrancás de cero. Tu identidad profesional empieza con un CV vacío. Todo lo que creaste, aprendiste, construiste, cuidaste durante doce años de formación desaparece como si nunca hubiera existido. Esa fractura es un desperdicio monstruoso — y PLANEDU la elimina.

El Portfolio Ciudadano Único es la misma herramienta. No hay un portfolio escolar y un portfolio ciudadano. Hay uno solo que nace a los seis años en la Escuela del Futuro y crece con la persona toda la vida. En la escuela documenta creaciones, proyectos de equipo, certificaciones de dominio, residencias de contribución, participaciones en Paneles Ciudadanos simulados, impacto comunitario verificado. En la vida adulta documenta contribuciones a Nodos de Actividad, participación en Paneles Ciudadanos reales, proyectos de impacto comunitario, horas de cuidado, formación continua, creaciones culturales, restauración ambiental — todo lo que la Economía de la Contribución reconoce como valioso.

Es el tejido conectivo entre PLANEDU y PLANREP. El egresado de una Escuela del Futuro no llega al mundo adulto con las manos vacías y un título de papel. Llega con un portfolio vivo de diez años de creaciones verificadas, contribuciones documentadas y capacidades demostradas. Y ese portfolio sigue creciendo: cada contribución en un Nodo de Actividad, cada participación en un Panel Ciudadano, cada hora de cuidado comunitario se suma al registro. El portfolio no solo documenta lo que la persona hizo — amplifica lo que la persona recibe. En la Economía de la Contribución, el DNP base es un derecho universal, pero la contribución verificada amplifica el dividendo. El Portfolio Ciudadano es el mecanismo de esa amplificación.

**Arquitectura técnica:** El Portfolio Ciudadano Único se construye sobre un estándar abierto, interoperable, soberano. Los datos son propiedad del ciudadano — no del Estado, no de la escuela, no de ninguna plataforma privada. El ciudadano decide qué comparte, con quién, y para qué. El estándar es compatible con la PAA (la plataforma educativa), con los sistemas de los Nodos de Contribución, con los registros de los Paneles Ciudadanos, y con cualquier institución que adopte el protocolo. No hay vendor lock-in. No hay base de datos centralizada que un gobierno futuro pueda usar para vigilar. Hay un estándar abierto y una red distribuida donde cada ciudadano es dueño de su propia historia.

El Portfolio Ciudadano Único resuelve un problema que ningún sistema educativo del mundo ha resuelto: la continuidad entre la formación y la vida. Entre lo que aprendés y lo que contribuís. Entre el potencial que desarrollás en la escuela y el impacto que generás en tu comunidad. No es un documento. Es una identidad — la identidad de alguien que lleva toda la vida creando, cuidando, pensando, comunicando, construyendo, colaborando y conociendo. La identidad de un Hombre Gris.

---

## SECCIÓN 21: VISIÓN 2040 — LA ARGENTINA QUE EDUCAMOS

> *"No construimos un sistema educativo. Construimos un país."*

Es 2040. Catorce años pasaron desde que PLANEDU se puso en marcha. Los escépticos dijeron que era imposible. Los gradualistas dijeron que era prematuro. Los fiscalistas dijeron que era caro. Los políticos dijeron que era peligroso. Todos se equivocaron.

**Los números:**

| Indicador | Argentina 2026 | Argentina 2040 | Cambio |
|---|---|---|---|
| Posición PISA | 63 de 81 | Top 20 mundial | +43 posiciones |
| Alumnos sin nivel mínimo de lectura | 46% | <10% | -36 puntos |
| Alumnos sin nivel mínimo de matemáticas | 69% | <15% | -54 puntos |
| Tasa de graduación secundaria | ~53% de referencia (sección 1) | Al menos 85% al cierre de 2041, según el Tablero Nacional | Al menos +32 puntos porcentuales |
| Docentes con formación de excelencia | ~5% (estimado con estándar PLANEDU) | 65% (100.000+ Maestros Creadores de ~500.000 docentes totales) | Transformación de la profesión |
| Salario docente promedio | ~USD 500/mes | ~USD 2.500/mes (2.5× profesional mediano) | ×5 en términos reales |
| Bilingüismo funcional (B2+ inglés) en egresados secundarios | <5% | 70% | ×14 |
| Tercer idioma (originario o regional) | <1% | 25% | Recuperación lingüística |
| Alumnos con acceso a PAA | 0 | 12 millones (100%) | Cobertura universal |
| Países que usan o adaptan PAA | 0 | 12 | Argentina como exportador educativo |
| Escuelas del Futuro operativas | 0 | 500 (irradiando a ~15.000 escuelas convencionales) | Red nacional consolidada |

Pero los números no cuentan la historia que importa. La historia que importa es la de Valentina — y la de su hermano menor, Matías.

---

**Un día en la vida de Valentina, 16 años, Escuela del Futuro "Juana Azurduy", Resistencia, Chaco. Marzo de 2040.**

**7:30 — Llegada.** Valentina camina siete cuadras desde su casa hasta la escuela. El barrio no siempre fue así: antes era uno de los más postergados de Resistencia. Pero la Escuela del Futuro, el programa PLAN24CN y el Nodo de Contribución que funciona a tres cuadras transformaron la zona. Hay árboles, hay veredas anchas, hay un parque con equipamiento, hay un taller de cerámica que abre a las seis de la mañana y un comedor comunitario que no cierra nunca. La escuela es un edificio bello — madera y vidrio, ventilación natural, huerto en la terraza, paneles solares en el techo. El Nodo vibra al lado: adultos que entran y salen, algunos contribuyendo horas de cuidado, otros terminando un proyecto de carpintería, otros participando del programa de alfabetización digital que da una vecina jubilada. Valentina no piensa en eso: para ella siempre fue así. Pero su mamá sí se acuerda de la escuela de chapas y ventiladores rotos donde ella estudió — y del terreno baldío donde ahora funciona el Nodo.

**8:00 — Proyecto de equipo: Calidad del agua del Río Negro.** Valentina trabaja con su equipo de cuatro compañeros en un proyecto que llevan tres meses: están analizando la calidad del agua del Río Negro que atraviesa la ciudad. Recogieron muestras, las analizaron con equipos del laboratorio escolar (microscopio digital, kit de análisis químico, sensores de pH y turbidez), cruzaron los datos con imágenes satelitales de la cuenca que descargaron de la plataforma CONAE, y están armando un informe con recomendaciones para el municipio. El informe incluye visualizaciones de datos que hicieron en la PAA, un análisis histórico de la contaminación del río (entrevistaron a pescadores del barrio que recordaban cómo era el agua hace 30 años), y una propuesta de bioremediación con plantas nativas que investigaron con un biólogo del INTA que les da mentoría virtual. Todo queda documentado en el Portfolio Ciudadano Único de cada integrante del equipo — el mismo portfolio que empezaron a los seis años y que los va a acompañar toda la vida. Las capacidades en juego: PENSAR (análisis de datos, método científico), CUIDAR (el río, el ecosistema, la salud de la comunidad), COLABORAR (equipo de cuatro con roles rotativos), COMUNICAR (el informe, las entrevistas, la presentación al municipio), CONOCER (biología, química, historia local, ecología).

**9:45 — Sesión con AI co-tutor: Matemática avanzada + Alfabetización post-laboral.** Valentina quiere estudiar ingeniería ambiental. La PAA sabe esto — sabe sus intereses, sus fortalezas, sus áreas de crecimiento — y le propone un módulo de cálculo vectorial que está un nivel por encima de donde está la mayoría de sus compañeros. No importa: en aprendizaje por dominio, cada uno avanza a su ritmo. La AI le presenta el concepto con una visualización 3D, le hace tres preguntas para verificar comprensión, detecta que tiene una laguna en un concepto previo (derivadas parciales), y le ofrece un repaso de 15 minutos antes de seguir. Valentina acepta, llena la laguna, y continúa. Después dedica cuarenta minutos a un módulo de CONOCER que no existía en ninguna escuela del mundo hace quince años: alfabetización post-laboral. Valentina entiende qué es un Fideicomiso de Propósito Perpetuo — cómo funciona, quién lo gobierna, de dónde salen los retornos. Entiende qué es el DNP — el Dividendo Nacional de Productividad — y por qué no es un subsidio sino un derecho derivado de la productividad colectiva. Entiende cómo funciona la Economía de la Contribución: que hay formas de generar valor que el mercado no paga pero la sociedad necesita, y que el sistema argentino las reconoce. No lo entiende en abstracto — lo entiende porque su mamá recibe el DNP piloto, porque el Nodo de su barrio funciona gracias a un fideicomiso de infraestructura comunitaria, porque ella misma ya participó en un Panel Ciudadano de Futuro Económico simulado en la escuela. Todo queda registrado en su mapa de dominio — no como nota, sino como capacidad verificada. Las capacidades: PENSAR (razonamiento abstracto, resolución de problemas), CONSTRUIR (la matemática como herramienta para diseñar soluciones de ingeniería), CONOCER (alfabetización económica profunda, comprensión de los sistemas que sostienen su mundo).

**11:00 — Almuerzo en la cocina escolar.** Hoy le toca a Valentina cocinar con su grupo. Los ingredientes vienen del huerto de la terraza (lechuga, tomate, albahaca — estamos en marzo, pleno verano chaqueño) y de la Red de Productores Regenerativos PLANISV que abastece a la escuela. Preparan una ensalada con pollo de un productor local que cría sin antibióticos. Mientras cocinan, la docente de CUIDAR les explica la cadena de valor: de dónde viene cada ingrediente, cuántos kilómetros viajó, cuánto carbono se secuestró en el suelo donde creció el tomate, y por qué eso importa. No es una clase: es una conversación mientras pican verdura. Las capacidades: CUIDAR (nutrición, relación con la comida, cuidado del cuerpo), CONSTRUIR (cocinar es construir con las manos), CONOCER (biología, ecología, economía de alimentos).

**13:00 — Residencia de Contribución en un Nodo de Actividad.** Valentina toma el colectivo (gratuito para estudiantes) hasta el Nodo de Contribución del barrio Toba, a quince minutos de la escuela. No va como empleada ni como pasante — va como contribuidora. El Nodo está trabajando en el rediseño de un espacio comunitario para el barrio que se está urbanizando con PLAN24CN, y a Valentina le asignaron la sección de diseño participativo: tiene que entrevistar a los vecinos, entender cómo usan el espacio público, y proponer un diseño que refleje lo que necesitan. Hoy tiene una reunión con un grupo de abuelas del barrio que le cuentan cómo era el barrio antes, qué les falta, qué sueñan. Valentina toma notas, dibuja croquis, y empieza a modelar en 3D en la tablet que le dio la escuela. Trabaja al lado de Ramón, un ex-empleado municipal de 52 años que recibe el DNP piloto y contribuye al Nodo diseñando mobiliario urbano con madera recuperada — no porque lo obliguen, sino porque es lo que sabe hacer y le da sentido. Y de Luciana, una arquitecta de 32 años que ella misma egresó de una Escuela del Futuro en Corrientes y que coordina los proyectos del Nodo. Valentina ve algo que ningún manual le podría enseñar: adultos que no trabajan *para* alguien sino que contribuyen *con* su comunidad. Todo lo que hace queda registrado en su Portfolio Ciudadano — el mismo que empezó a los seis años. Las capacidades: CREAR (diseño), COMUNICAR (entrevistas, escucha activa), COLABORAR (trabajo intergeneracional con la comunidad), CONSTRUIR (modelado 3D, diseño espacial), CUIDAR (escuchar a las abuelas, diseñar para el bienestar de otros).

**16:30 — English Conversation Club.** De vuelta en la escuela, Valentina se conecta al club de conversación en inglés de la PAA. Hoy el grupo incluye estudiantes de una escuela en Tallin, Estonia, y otra en Medellín, Colombia. El tema de conversación: ¿cómo se aborda la contaminación del agua en cada país? Valentina presenta los hallazgos de su proyecto del río Negro — en inglés, con visualizaciones, con pasión. Los estonios le cuentan sobre su sistema de monitoreo digital de ríos. Los colombianos le cuentan sobre la descontaminación del río Medellín. Valentina toma nota de ideas que puede usar en su proyecto. Las capacidades: COMUNICAR (en inglés, con audiencia internacional, sobre un tema técnico), CONOCER (perspectiva global, comparación de realidades), COLABORAR (con personas de otras culturas y países).

**18:00 — Makerspace: Proyecto Capstone.** Es voluntario, pero Valentina viene casi todas las tardes. Está trabajando en su Proyecto Capstone — el proyecto final que integra todo lo que aprendió en su trayectoria. El suyo: un filtro de agua de bajo costo fabricado con materiales locales (arena, grava, carbón activado de cáscara de coco, y una membrana de cerámica que aprendió a hacer en un taller con un ceramista del Nodo de Contribución PLANREP). El filtro cuesta menos de USD 15 en materiales y puede potabilizar 200 litros de agua por día. Valentina ya probó un prototipo en el laboratorio de la escuela y los resultados fueron buenos. Su plan: instalar los primeros 20 filtros en una comunidad Qom del interior del Chaco que no tiene agua potable de red. Ya habló con el cacique de la comunidad (en una visita de campo que organizó la escuela), ya tiene los materiales (donados por una empresa local a cambio de crédito fiscal por pasantía), y ya tiene un equipo de tres compañeros que la ayudan. El impacto — 120 personas con acceso a agua potable por primera vez — queda verificado en su Portfolio Ciudadano Único y amplifica el DNP de su familia: la contribución medida y verificada no solo genera reconocimiento sino retorno real dentro de la Economía de la Contribución. Las capacidades: CREAR (diseñar algo que no existía), CONSTRUIR (fabricar con las manos), CUIDAR (resolver un problema de salud pública real), PENSAR (método científico aplicado, análisis de datos de calidad de agua), COLABORAR (equipo + comunidad + empresa), COMUNICAR (presentación del proyecto al cacique, a la empresa, a los evaluadores de portfolio), CONOCER (ingeniería de materiales, química del agua, realidad social del Chaco profundo).

---

**Mientras tanto, en la misma escuela: Matías, 9 años.** El hermano menor de Valentina llegó a la Escuela del Futuro hace tres años leyendo a nivel de un chico de 6. *Leer para Encender* lo detectó en el diagnóstico del primer día. Durante 18 meses, su primera hora de cada mañana fue en el motor de lectura adaptativo — gamificado, implacable, diseñado para encontrar exactamente lo que Matías no entendía y enseñárselo a su ritmo. Matías odiaba leer. *Leer para Encender* no le pidió que amara leer — le propuso desafíos, le dio insignias, le desbloqueó el taller de carpintería avanzada cuando alcanzó el umbral de lectura para comprender planos. Hoy Matías lee a nivel de su edad. Devora libros de aventuras por las noches — no porque alguien se lo pida, sino porque descubrió que leer es la puerta a mundos que no conocía. El mes pasado desbloqueó el taller de robótica porque alcanzó el umbral de comprensión de manuales técnicos. Su mamá, que nunca leyó un libro completo en su vida, participa del círculo de lectura comunitario de la Escuela Abierta los jueves a la noche — *Encender en Casa* le enseñó que la lectura no es solo para los chicos. La familia entera cambió. La casa tiene libros ahora. Matías y su mamá leen juntos los domingos.

**El Portfolio Ciudadano de Valentina al egresar:**

| Categoría | Contenido | Cantidad |
|---|---|---|
| Proyectos de equipo completados | Calidad del agua, huerto escolar, documentales cortos, estudio de biodiversidad urbana, diseño de espacio público, campaña de reciclaje barrial | 12 |
| Creaciones individuales | Filtro de agua Capstone, serie de fotografías del río Negro, ensayo sobre urbanismo chaqueño, modelo 3D de espacio comunitario, programa de análisis de datos, podcast sobre historias del barrio | 35 |
| Idiomas | Español (nativo), Inglés (C1), Guaraní (conversacional, aprendido en intercambios con comunidad Qom) | 3 |
| Residencias de Contribución completadas | Nodo de Contribución barrio Toba (6 meses), laboratorio INTA (3 meses), Nodo de Contribución PLANREP (1 mes), finca PLANISV (2 semanas), municipio de Resistencia (3 meses) | 6 |
| Impacto comunitario verificado | 20 filtros de agua instalados en comunidad Qom de General San Martín, Chaco. 120 personas con acceso a agua potable. Informe de calidad del agua del Río Negro presentado al Concejo Deliberante. Diseño participativo de espacio comunitario barrio Toba. | Verificado en Portfolio Ciudadano |
| Participación cívica | Panel Ciudadano de Futuro Económico (Chaco) — participación real en deliberación sobre fideicomisos de infraestructura provincial | Documentada |
| Certificaciones de dominio | 7/7 Capacidades en nivel "Avanzado". Cálculo vectorial. Diseño 3D. Análisis de datos. Alfabetización post-laboral. Primeros auxilios. | 12 |

Valentina no tiene "ofertas de empleo" esperándola. Tiene algo más potente: un Portfolio Ciudadano Único con contribuciones verificadas que la acompañan desde los seis años. Tiene un DNP base que cubre sus necesidades fundamentales — vivienda, alimentación, salud — porque es su derecho como ciudadana argentina, derivado de la productividad colectiva de los fideicomisos. Tiene ingresos amplificados por cada contribución documentada en su portfolio. Y tiene la libertad radical de diseñar su propio camino: puede estudiar ingeniería ambiental en la UTN, puede aceptar la beca en Tallin que surgió del club de inglés, puede quedarse en el Nodo de Contribución del barrio Toba profundizando su trabajo de diseño comunitario, puede crear su propio proyecto de potabilización para el Chaco profundo. No tiene que elegir entre sobrevivir y crear. El sistema le garantiza lo primero para que ella pueda dedicarse a lo segundo. Y participa, a sus dieciséis años, en un Panel Ciudadano de Futuro Económico en Chaco — deliberando junto a ciudadanos adultos elegidos por sorteo sobre cómo deben invertirse los retornos de los fideicomisos provinciales en la próxima década.

Pero lo más importante no está en la tabla. Lo más importante es algo que no se puede medir: la **confianza tranquila** de alguien que sabe lo que puede hacer — porque lleva haciéndolo desde los 6 años. Valentina no espera que alguien le diga qué hacer. No espera que el Estado le resuelva la vida. No espera que un título la defina. Sabe quién es, sabe qué quiere, sabe cómo contribuir, y sabe que si algo no funciona, puede crear la solución. No es arrogancia — es la potencia natural de un ser humano al que no le robaron su capacidad de crear.

Valentina no es un caso excepcional. Es el producto normal de un sistema que funciona. Es lo que pasa cuando en vez de apagar a la gente, le encendés el fuego. Valentina es una Hombre Gris — una persona que pule su carácter cada día, que brilla con la potencia tranquila de quien sabe lo que puede dar.

---

**La Argentina de 2040 en un párrafo:**

La Argentina está en medio de la transición más profunda de su historia — y la está atravesando de pie. En este escenario de 2040, el DNP avanza hacia la cobertura nacional prevista para 2037–2043, tras un piloto en tres a cinco provincias con fideicomisos maduros entre 2033 y 2037. Su expansión depende de los retornos efectivos que prevé PLANREP. La Economía de la Contribución opera a escala: los Nodos de Contribución en todo el país canalizan actividades que el mercado no paga pero la sociedad necesita — cuidado, cultura, restauración ambiental, formación, diseño comunitario. La profesión de Maestro Creador es una de las tres más prestigiosas del país. La PAA es usada por 50 millones de hispanohablantes en 12 países — la mayor plataforma educativa en español del mundo. Delegaciones de 30 países visitan las Escuelas del Futuro cada año. La primera generación completa de egresados PLANEDU tiene entre 20 y 28 años: son ingenieros que diseñan las ciudades de PLAN24CN, productores que regeneran el suelo con PLANISV, contribuidores que dan vida a los Nodos en cada barrio, artistas que exportan cultura argentina al mundo, docentes que forman a la siguiente generación de Maestros Creadores. La sociedad delibera activamente sobre el Horizonte 3 — el futuro después del futuro — a través de Paneles Ciudadanos de Futuro Económico en cada provincia. No es una utopía resuelta. Es una sociedad que aprendió a diseñar su futuro colectivamente. Y están recién empezando.

Las personas apagadas son un recuerdo. El Hombre Gris — el que despierta, el que pule su carácter, el que enciende su espíritu — es el presente. Y el futuro.

---

## SECCIÓN 22: EL ARGUMENTO DEFINITIVO

> *"La educación es el arma más poderosa que podés usar para cambiar el mundo."*
> — Nelson Mandela

Hay un argumento que supera a todos los demás — más que el económico, más que el social, más que el estratégico. Es el argumento humano.

Cada año, 700.000 chicos argentinos empiezan primer grado. Esos 700.000 chicos van a vivir, si tienen suerte, ochenta años. Van a trabajar durante cincuenta. Van a votar en quince elecciones presidenciales. Van a criar hijos que van a criar hijos. Las decisiones que esos 700.000 chicos tomen durante su vida — qué producir, qué consumir, a quién votar, cómo tratar al prójimo, cómo cuidar el planeta, qué crear, qué destruir — van a determinar el futuro del país y su contribución al mundo.

¿Qué herramientas les damos para tomar esas decisiones?

El sistema actual les da fragmentos de información que olvidan, hábitos de obediencia que los limitan, y la ilusión de que un título vale por sí mismo. Les roba doce años de su vida y les devuelve un papel.

PLANEDU les da capacidades reales para crear, cuidar, pensar, comunicar, construir, colaborar, y conocer. Les devuelve doce años de descubrimiento, de creación, de crecimiento. Y les da algo que ningún sistema educativo del mundo les da hoy con esta ambición: la posibilidad de convertir a la Argentina en el país que produce las **mejores experiencias humanas del planeta** — no porque tenga más recursos, sino porque tiene la gente más preparada para crearlas.

Un pueblo que sabe crear, crea belleza. Un pueblo que sabe cuidar, cura heridas. Un pueblo que sabe pensar, resuelve problemas. Un pueblo que sabe comunicar, construye puentes. Un pueblo que sabe construir, transforma la materia en refugio. Un pueblo que sabe colaborar, es invencible. Un pueblo que se conoce a sí mismo, no se deja engañar.

Ese pueblo no existe todavía. Pero puede existir. Tiene la tierra (PLANISV), las ciudades (PLAN24CN), el trabajo (PLANREP), y ahora la educación (PLANEDU) para hacerlo posible.

La Argentina no necesita más planes. Necesita **el plan correcto**, ejecutado con convicción, sostenido en el tiempo, y medido con honestidad. PLANEDU es ese plan. No porque sea perfecto — ningún plan lo es — sino porque parte de la pregunta correcta y la responde con la ambición que la Argentina merece.

La pregunta es: ¿para qué educamos?

La respuesta es: para que cada argentino pueda vivir la mejor vida posible y ayudar a otros a hacer lo mismo. Para que la Argentina sea, en una generación, el lugar donde el mundo venga a aprender cómo se forma un ser humano completo. Para que cada argentino tenga su instante — y se convierta en Hombre Gris. En alguien que brilla.

> *"No les enseñemos a nuestros hijos a ganarse la vida. Enseñémosles a crear una vida que valga la pena ser vivida — y que haga del mundo un lugar mejor para todos."*

---

**PLANEDU es uno de los 27 planes temáticos del proyecto ¡BASTA!.**

| Documento | Crisis que Aborda | Visión |
|---|---|---|
| **PLAN24CN** | Colapso urbano y concentración territorial | 24 ciudades nuevas diseñadas para el bienestar humano — donde cada calle, cada parque, cada edificio está pensado para que la vida sea buena |
| **PLANISV** | Degradación del suelo y la producción | Suelo vivo como infraestructura estratégica nacional — 39 millones de hectáreas restauradas, producción regenerativa, soberanía alimentaria |
| **PLANREP** | Empleo público improductivo y trampa fiscal | Reconversión de 1.5 millones de personas hacia trabajo creador — la Economía de la Vida y la Economía de la Inteligencia como destino |
| **PLANEDU** | Sistema educativo obsoleto que apaga a las personas en vez de encenderlas | Refundación educativa para la soberanía del conocimiento humano — Siete Capacidades, Maestros Creadores, y la promesa de que cada argentino tenga su instante y se convierta en Hombre Gris |
| **PLANJUS** | Justicia lenta, corrupta e inaccesible; el pueblo no confía en el sistema | Justicia popular en 15/45/90 días — paneles ciudadanos por sorteo, anticorrupción por diseño, justicia restaurativa, Casas JUS en cada municipio |

**Veintisiete planes temáticos y un protocolo. Un solo propósito: que la Argentina sea el mejor lugar del planeta para vivir una experiencia humana.**

**¡BASTA!.**

---

## SECCIÓN 18: INTEGRACIÓN CON EL MARCO ¡BASTA!

Esta sección documenta cómo PLANEDU se acopla al resto del ecosistema de mandatos. Todo vínculo declarado acá tiene su contraparte espejo en el plan referenciado: si acá aparece *"aporta a PLANXXX"*, en PLANXXX aparecerá *"recibe de PLANEDU"*.

### Lo que PLANEDU aporta al ecosistema

| Plan destinatario | Naturaleza | Tipo | Qué aporta |
|---|---|---|---|
| **PLANCUL** | IMPORTANT | INSTITUTIONAL | Escuelas enseñan Rondas de Escucha; niños son Dendritas nativas |
| **PLANMESA** | CRITICAL | INSTITUTIONAL | A partir de Fase 1: Capa de Estudio de la Credencial se construye en PLANEDU (Fase 0 de PLANMESA es arranque técnico autónomo) |
| **PLANCUIDADO** | IMPORTANT | INSTITUTIONAL | Formación inicial de cada tipo de Pacto; currículum de cuidado desde primaria |
| **PLANMEMORIA** | CRITICAL | INSTITUTIONAL | A partir de Fase 1: Bastón Memorial a los 12 años como rito cívico en la escuela (Fase 0 de PLANMEMORIA es arranque del archivo federado de 7 nodos) |
| **PLANDIG** | IMPORTANT | TECHNICAL | Requisitos de conectividad y asistencia escolar. La Plataforma de Aprendizaje Adaptativo se evalúa por separado. |
| **PLANREP** | IMPORTANT | LABOR | Estándares de formación y registros de cohortes para acreditar egresos sin contar dos veces a la misma persona. |
| **PLANPUERTA** | IMPORTANT | DATA | Verificación por cohorte de la oferta local de formación antes de una búsqueda externa |
### Lo que PLANEDU necesita de otros

| Plan fuente | Naturaleza | Tipo | Qué recibe |
|---|---|---|---|
| **PLANDIG** | IMPORTANT | TECHNICAL | Asistencia e interoperabilidad del estadio A. La PAA usa infraestructura disponible y modo sin conexión hasta que se habilite ArgenCloud. |
| **PLANREP** | IMPORTANT | FINANCIAL | Para la expansión, 10% del excedente verificado en transición y 10–15% a régimen, incluido el Fondo de Convergencia. Primer saldo positivo previsto en 2032–2036. |
| **PLANREP** | IMPORTANT | LABOR | Graduados PLANREP se convierten en Maestros de Oficio |
| **PLANCUL** | IMPORTANT | INSTITUTIONAL | Rondas de Escucha y experiencias de las Dendritas como insumos para actividades escolares. |
| **PLANMESA** | IMPORTANT | INSTITUTIONAL | Criterios de estudio y acreditación de la Credencial de Materia para orientar los módulos de aprendizaje. |
| **PLANCUIDADO** | IMPORTANT | INSTITUTIONAL | Contenidos y prácticas supervisadas de cuidado para el currículo, sin imponer tareas laborales al alumnado. |
| **PLANMEMORIA** | IMPORTANT | INSTITUTIONAL | Materiales del Bastón Memorial para actividades escolares de consulta y transmisión de antecedentes. |


## Interconexiones críticas con PLANMOV y PLANTER (post-auditoría 2026-04-26)

> **NOTA:** PLANMOV y PLANTER siguen siendo **un solo PLAN cada uno**. Las referencias a líneas internas (L1, L2, L3, L4) corresponden al estadiamiento dentro de su propio archivo, no a PLANes nuevos. Ver `DEPENDENCY_GRAPH.yml`.

### Con PLANMOV
- Demanda que este PLAN deposita en PLANMOV: transporte escolar accesible (línea L1) + accesibilidad universal en escuelas.
- Capacidad que PLANMOV deposita en este PLAN: datos de localización escolar para planificar redes de transporte.
- Punto de conflicto identificado: ninguno significativo en tranche-1; en tranche-3 se sincroniza con AMBA-T (L3).
- RACI: ver `RACI_MATRIX.md`.

### Con PLANTER
- Demanda territorial que este PLAN deposita en PLANTER: contenidos de educación intercultural en territorios originarios (línea L3).
- Restricción ecológica/originaria que PLANTER impone a este PLAN: ninguna directa; coordinación con INAI para contenidos culturales.
- Mecanismo de resolución: RACI cruzada en `RACI_MATRIX.md`.

---

## Parche post-auditoría 2026-04-26

> **STATUS LOCAL:** alineado con auditoría 2026-04-26.
> **CANONICAL_ARCHITECTURE:** 27 thematic + PLANRUTA protocol — este PLAN sigue siendo **uno** de los 27 (o el protocolo, si es PLANRUTA). **Sin splits.**

### 1. Tranche assignment
- **Tranche:** tranche-1
- **Misión matrix:** Verde
- **Justificación:** ver `MATRIZ_MISIONES_Y_PLANES_ES.md` y `HOJA_DE_RUTA_CONSOLIDADA_BASTA.md`.

### 2. Lo que NO haremos en fase 1 / qué simplificamos
Alfabetización + asistencia + tutoría.

### 3. Kill/Scale gates
Ver `KILL_SCALE_GATES.md` sección `PLANEDU`. Tres gates con 5 criterios cada uno y condición de KILL automática. El PEO no firma promoción sin gate cerrado.

### 4. Top-3 attack paths
Ver `READINESS_GATES_ADVERSARIAL.md` sección `PLANEDU`. Cada attack path con mitigación nombrada, owner, fallback budget e indicador de activación. Vinculante para promoción de tranche.

### 5. Promesa pública medible
> "Al mes 24 del programa común, al menos nueve de cada diez chicos de tercer grado de las escuelas piloto van a leer. El abandono en esas escuelas tendrá que ser inferior al 5%. Con PLANSAL se verificará el acceso a atención nutricional del 100% de los chicos elegibles de esas escuelas."

### 6. Dependencias canónicas
Ver `DEPENDENCY_GRAPH.yml` sección `PLANEDU`. Esta prosa cede ante el grafo en caso de conflicto.
- Depende de: PLANDIG, PLANRUTA.
- Provee a: PLANCUL, PLANEB, PLANTALLER, PLANCUIDADO.

### 7. Privacy Impact Assessment
No requiere PIA específico (este PLAN no toca datos personales sensibles directamente). Si en fase de implementación se identifican datos personales, generar PIA antes de piloto.

### 8. Opinión legal
No requiere opinión legal stub específica en tranche-1 (riesgo legal bajo). Reevaluar al cierre de cada gate.


---

## ANEXO — EL DESMONTAJE (incorporado el 2026-08-01 desde PLANFOCO)

> **Procedencia.** Este anexo se agrega desde el tramo D de `PLANFOCO` (ordinal 26) y **no modifica ninguna sección anterior de PLANEDU**: ni las Siete Capacidades, ni el Aprendizaje por Dominio, ni el Pacto de la Dignidad, ni una sola cifra. Se anexa al final, sin insertar nada en el medio, para no correr ninguna línea de este documento. Reversible sin residuo: alcanza con borrar este anexo.

**Por qué existe, y es una reparación antes que una incorporación.** `PLANDIG` afirmaba en su sección 9.4 que la Ecología de la Atención *«articula directamente con PLANEDU (alfabetización algorítmica como materia desde secundaria)»*. **La palabra «algorítmica» no aparecía ni una sola vez en este documento.** Lo más cercano era la fila de diagnóstico que dice *«Alfabetización digital | Parcial, desactualizada»*, que describe un problema y no una materia. La referencia cruzada estaba rota desde que se escribió, PLANDIG no mintió —escribió lo que suponía que su vecino tenía— y ninguna de las dos partes era internamente incoherente. **Este anexo la vuelve verdadera.**

**Qué es el Desmontaje.** Una capacidad técnica, no una actitud moral. No es «pensamiento crítico» en el sentido de desconfiar más: un ciudadano que no le cree a nada es tan manejable como uno que le cree a todo, y sale más barato de producir. Es la operación de agarrar una pieza de comunicación —un aviso, una nota, un video, un discurso, un gráfico, un posteo— y responder cinco preguntas con respuesta verificable: **quién la hizo** (quién la produjo y quién la pagó, no quién la firma), **con qué materiales** (qué es dato, qué es cita, qué es inferencia y qué es adjetivo), **con qué técnica** (qué recurso formal se usó y qué efecto produce), **qué falta** (cuál es la pregunta que la pieza no responde), y **qué haría falta para saber si es cierto** — que no es un juicio de veracidad sino la identificación del dato que habría que ir a buscar y del lugar concreto donde está.

**Dónde entra en la arquitectura de este PLAN.** El Desmontaje no es una materia nueva del currículum enciclopédico que este PLAN vino a reemplazar: es una práctica que atraviesa las capacidades de **Pensar**, **Comunicar** y **Conocer**, y se evalúa por portfolio como todo lo demás acá. La disciplina de Aprendizaje por Dominio aplica sin excepción: se avanza por demostración de competencia y no por calendario.

**Las tres reglas que impiden que esto se convierta en adoctrinamiento**, y son innegociables porque la objeción es legítima:

1. **El corpus de ejemplos es abierto y contable.** Todas las piezas que se usan se publican con su procedencia en el Acervo de PLANFOCO, y el **balance por origen es un indicador público**. No hay comité que juzgue equilibrio: hay un número que cualquiera puede mirar.
2. **Al menos una de cada tres piezas es material del propio Estado**, incluido el del gobierno en ejercicio. Una materia de desmontaje que nunca desmonta un aviso oficial enseña lo contrario de lo que dice enseñar.
3. **La evaluación no juzga conclusiones.** Se evalúa si el alumno identificó el origen, separó dato de inferencia, nombró la técnica y formuló qué dato habría que buscar. **Nunca a qué conclusión llegó.** Dos alumnos que desmontan la misma pieza con el mismo rigor y sacan conclusiones opuestas tienen los dos la nota completa, y el manual del docente lo dice en la primera página.

**Qué aporta PLANFOCO y qué no.** Aporta el material —producido con trazabilidad de procedencia y publicado abierto para que lo use cualquier docente sin pedir permiso— y la formación de los mediadores de la Biblioteca Viva, que trabajan con adultos y no dan clase. **No aporta currículum, no evalúa alumnos y no forma docentes**: eso es de este PLAN y de la ANCE, y la separación es deliberada. Una agencia de comunicación que forma docentes en interpretación de mensajes es exactamente el organismo que PLANFOCO tiene prohibido crear.
