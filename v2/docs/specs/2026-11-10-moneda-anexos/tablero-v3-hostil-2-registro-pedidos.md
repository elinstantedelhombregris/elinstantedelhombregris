# Tablero v3: ataque al registro y a los pedidos

## Veredicto

El registro mecánico es fatal: InfoLEG no marca «cambios de regla», marca «modifican y/o complementan». Para la Ley 24.156 eso son 1.946 entradas, la mayoría emisiones de Letras.
Los pedidos sirven si se reescriben: uno probablemente ya está publicado, otro se puede reconstruir, y «no se litiga» trata el silencio como si fuera una respuesta.
Hay que sacar el registro, archivar las páginas de InfoLEG y presentar dos o tres pedidos con reclamo administrativo.

## Lo que comprobé hoy

- **Ley 27.275** `[V]` (servicios.infoleg.gob.ar/infolegInternet/anexos/265000-269999/265949/texact.htm):
  - Pide cualquiera, sin motivo y sin abogado (art. 4), pero identificándose (art. 9). El banco central está obligado (art. 7 inc. o). Es gratis (art. 6).
  - Se entrega lo que existe, sin obligación de procesarlo (art. 5).
  - Plazo de 15 días hábiles, más 15 por acto fundado (art. 11).
  - El silencio o la respuesta incompleta valen como negativa injustificada, y la negativa la firma la máxima autoridad (art. 13).
  - Hay amparo (art. 14) o reclamo ante la Agencia (art. 15), los dos dentro de 40 días hábiles.
  - Excepción del inc. b: lo que ponga en peligro «el correcto funcionamiento del sistema financiero o bancario». También los incisos c, d y f. **No hay una excepción cambiaria ni monetaria.** Lo que se pueda separar se entrega con tachas (art. 12).
- **InfoLEG, «Normas que modifican y/o complementan a…»** `[V]` (verVinculos.do?modo=2&id=554, 542 y 328):
  - **Ley 24.156:** 1.946 entradas hasta el 30/10/2026. Unas 1.100 son resoluciones conjuntas de deuda. También están 65 leyes, entre ellas todas las de presupuesto, y 57 DNU.
  - **Ley 24.144:** 96 entradas. 25 son Comunicaciones «B» de circularización de saldos. Después de 2012 aparecen designaciones y la remoción de un presidente.
  - **Ley 23.928:** 76 entradas. Están la 25.561 y los DNU de 2002, pero también la promoción industrial, la vivienda y leyes de presupuesto.
- **Conjunto de datos de InfoLEG** `[V]` (datos.jus.gob.ar, muestra de modificatorias):
  - No tiene **ningún campo de tipo de relación**.
  - En la primera fila figura la Ley 14.250, de 1953, como «modificatoria»: hay que comprobar de qué lado va cada columna `[E]`.
- **Sitio del fondo previsional:** bloquea el acceso automatizado (403). Que publica la cartera cada mes lo dice la prensa `[M]`.

## Tabla de ataques

| # | Pieza | Ataque (premisa → mecanismo → consecuencia) | ¿Y después qué? | Clase | Arreglo | ¿Sobrevive? |
|---|---|---|---|---|---|---|
| 1 | A | La regla supone que la marca dice «cambio» → dice «modifica y/o complementa», sin un campo que lo distinga → 1.946 renglones para la 24.156 | 1) 125 «cambios» por año. 2) La ley que reescribió un artículo pesa lo mismo que una Letra. 3) Lo que importa se encuentra a mano | FATAL | Filtrar por ley o DNU con «MODIFICACION» en el título | No. 1) El título lo resume InfoLEG, y los presupuestos figuran como «DISPOSICIONES» `[V]`. 2) Elegir el filtro es curar con la etiqueta de mecánico |
| 2 | A | Lo que movió metas y métodos probablemente vino de otros actos `[E]`: Comunicaciones «A», el directorio, notas del instituto, Hacienda, el Fondo | 1) Desde 2012 la Carta Orgánica muestra designaciones `[V]`. 2) La lista dice «casi nada cambió». 3) Con el sello del proyecto, eso se lee como absolución | FATAL | Sumar fuentes | No. Sin una marca de otro, todo se clasifica a mano |
| 3 | A | La lista de cinco la eligió el autor. Quedan afuera la 21.526, que se reformó junto con la 24.144 `[V]`, la 25.561 `[V]`, la movilidad y el fondo previsional `[M]`, y la coparticipación `[M]` | 1) Un economista del oficialismo: «eligió dónde tocó el otro». 2) «Fijada antes» no se puede probar. 3) Agregar o no agregar una ley confirma el sesgo igual | GRAVE | Que la lista sea una opinión firmada, con el motivo de cada ley | Sí. Un recorte declarado no se puede acusar de esconderse |
| 4 | A | «Sin totales» no impide que cualquiera ordene por gobierno en treinta segundos | 1) «400 cambios bajo X». 2) El número sale de la página del proyecto. 3) Queda citable | MANEJABLE | Se resuelve al sacar el registro | — |
| 5 | A | InfoLEG ya publica las cinco listas `[V]` | 1) No agrega nada. 2) Hay que mantenerlo. 3) Si InfoLEG corrige una marca, el registro queda viejo | FATAL | Sacar el registro y archivar cada mes, con huella, las páginas de InfoLEG | Sí. Detecta lo único nuevo, que InfoLEG reescriba sus marcas, y no publica una lista propia |
| 6 | A | Copiar marcas con nombre del proyecto, por ejemplo «REMUEVESE DEL CARGO» `[V]`. Si las columnas están invertidas, el error lleva ese nombre | 1) Error. 2) Lo señala alguien que fue funcionario y vive. 3) La corrección llega tarde | MANEJABLE | Enlazar en lugar de copiar, que con el 5 queda resuelto | Sí |
| 7 | B | Frente al art. 8 `[V]`, el resultado probable `[E]`: **precio:** «el de referencia del día», que no informa; **pases:** negativa por el inc. b; **fondo previsional:** «ya está publicado» `[M]`; **deuda flotante:** «no existe en esa forma» (art. 5) | 1) Dos respuestas mandan a lo que ya existía. 2) El archivo parece desprolijo. 3) Lo difícil termina en una negativa con un inciso | GRAVE | Leer lo publicado antes de pedir. Lo flotante se aproxima con lo devengado menos lo pagado de Presupuesto Abierto, que el plan ya archiva. Pedir documentos, no series | Sí. Un documento concreto le saca margen al art. 5, y si contestan que no existe, eso ya es información |
| 8 | B | El que pide es el fundador de un movimiento con programa monetario. No se le puede pedir el motivo, pero se identifica `[V]`, y la negativa la firma la máxima autoridad `[V]` | 1) Se responde pensando en un adversario. 2) Titular: «pidió lo que ya era público». 3) O: «el banco le negó datos a un dirigente», que es un hecho del movimiento y no del Tablero | GRAVE | Publicar cada pedido el día en que se presenta | Sí, con el costo político aceptado |
| 9 | B | «No se litiga». A los 40 días hábiles vencen las dos vías `[V]` | 1) El fundamento nunca se prueba. 2) La plantilla de negativa se vuelve costumbre `[E]`. 3) El archivo junta negativas que parecen tener razón | GRAVE | Reclamo ante la Agencia (art. 15), que no es litigar, solo cuando el fundamento es formal | Con condición. Si la Agencia confirma, el precedente perjudica a otros: no reclamar los pases sin un abogado |
| 10 | B | El silencio es negativa injustificada (art. 13) `[V]` | 1) «Sin respuesta» se queda corto. 2) «Negó» falsea. 3) Lo honesto: «venció el plazo; la ley lo trata como negativa sin fundamento; no se reclamó» | MANEJABLE | Una plantilla con esa frase | Sí |
| 11 | B | Puede estar publicado: la cartera del fondo previsional `[M]`, lo flotante, aproximado `[V del plan]`, y una parte de las operaciones con el Tesoro en los factores `[V, resumen]` | 1) Pedido redundante. 2) Pierde crédito. 3) El dato real queda sin pedir | GRAVE | Sacar el pedido al fondo previsional hasta haber leído su sitio a mano | Sí |

## Las dos preguntas finales

**(a)** No hay registro. Quedan las páginas de InfoLEG de las normas base, archivadas cada mes con su huella como cualquier otra fuente. Los cambios que mencione el informe anual los cita y los firma el autor, como opinión.

1. Se pierde una lista que nadie podía usar (ataques 1 y 5).
2. La opinión se acusa de sesgo, pero es una opinión declarada, no un instrumento que se presenta como neutral. Sobrevive.

**(b)** Sí, él, pero dos o tres:

- al banco central, el documento que registra el precio;
- al banco central, los pases en agregados;
- a la Tesorería, un reporte que exista.

El del fondo previsional espera. Se publican al presentarse, y se reclama solo cuando el fundamento es formal.

1. El titular político llega igual; si no se acepta ese costo, no se pide nada.
2. Si la Agencia confirma una negativa, el daño cae sobre otros. Por eso no hay reclamo de los pases sin preparación profesional. Sobrevive con esa condición.

## Lo que no hay que tocar

- El archivo con huella.
- Pedir solo lo que existe.
- Archivar cada respuesta tal cual llega.
- La advertencia «sin norma», llevada al informe anual.
- La prohibición de uso en campaña (P10).
- La tarea 2.2, que con un vistazo ya mató la regla.

## Qué me haría cambiar de opinión

1. Que la base completa (no la muestra) trajera el tipo de relación, y que «modifica» dejara menos de 50 cambios reales por ley.
2. Que los cambios de metas de la última década hayan sido por ley o DNU sobre estas cinco leyes.
3. Que el banco central haya contestado pedidos parecidos sobre pases con agregados.
