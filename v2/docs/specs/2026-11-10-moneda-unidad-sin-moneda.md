# Una unidad sin moneda

> **Leer primero** `2026-11-10-moneda-consolidado.md`: ordena lo que quedó de todo este trabajo y manda donde se contradiga con este documento.

**Estado:** versión 0. Hipótesis escrita para ser atacada. **Fue atacada y no pasó:** el resultado está en `2026-11-10-moneda-analisis-hostil-2.md`, que también lista los errores de este texto. Se conserva sin corregir como registro de lo que se atacó. No modifica ningún PLAN.
**Fecha:** 10 de noviembre de 2026.
**De dónde sale:** de `2026-11-10-moneda-analisis-hostil.md`, sección 5. Los cuatro nudos de ese análisis terminan en el mismo lugar, y este documento lo describe.

**Nombre de trabajo:** «la Vara». En los documentos anteriores ese nombre designaba una unidad que seguía los precios; acá designa otra cosa. No se usan las palabras «canasta» para la unidad ni «canje».

**Marcas.** `[V]` leído en InfoLEG. `[P]` fuente secundaria. `[E]` estimación o memoria. `[S]` simulación de juguete.

---

## 1. La idea

1. No se crea ninguna moneda. Se crea una **unidad**: un número público que sale de una regla.
2. La unidad no es deuda de nadie. No tiene emisor, ni reservas, ni se puede retirar. No se puede correr contra ella ni congelarla.
3. **Los contratos que duran** (sueldos, alquileres, deudas, jubilaciones, impuestos) se pactan en la unidad.
4. **Se paga con lo que cada uno tenga**: pesos, dólares, lo que el otro acepte.
5. La unidad sigue **lo que el país gasta por persona**, no los precios. Cuando al país le va mal, todos los contratos bajan juntos; cuando le va bien, suben juntos.

---

## 2. Qué es la Vara

**Definición.** Una Vara vale, cada semana, una fracción fija del gasto total por persona del país, medido en pesos.

Si el gasto por persona sube 10% en pesos, la Vara vale 10% más pesos. Si baja 10%, vale 10% menos.

**Qué promete.** No promete que comprás siempre lo mismo. Promete que **tenés siempre la misma parte de lo que el país gasta**.

**Por qué no los precios.** Una unidad atada a los precios le promete a todos poder de compra constante, y en un año malo el país no puede cumplirlo. El golpe lo termina absorbiendo el que pierde el empleo (nudo 1 del análisis hostil).

**Por qué no los salarios.** Si los sueldos se pactan en la unidad, el salario promedio no puede definirla: sería circular. El gasto total no tiene ese problema, porque lo determinan la cantidad de dinero que hay y la velocidad con que circula, no lo que dicen los contratos.

**Qué pasa en cada situación.**

| Situación | Qué hace la Vara | Qué le pasa a un sueldo, un alquiler o una deuda en Varas |
|---|---|---|
| El Estado emite de más | Sube lo mismo que subió el gasto | Suben en pesos lo mismo que los precios. Nadie pierde, salvo quien guardaba pesos |
| El Estado deja de emitir | Deja de subir ese mismo mes | Dejan de subir. No queda inflación «de arrastre» |
| Se derrumba la demanda (huida de capitales, pánico) | Baja | Bajan juntos en pesos. La empresa vende menos pero también paga menos: no necesita despedir |
| Sequía o caída de exportaciones | No se mueve | Compran menos, porque los precios suben. La pérdida se reparte entre todos |
| El país crece | Sube más que los precios | Compran más. El que ahorró en Varas participa del crecimiento |

**La diferencia con indexar por inflación.** Indexar por precios mira para atrás: los sueldos siguen a la inflación pasada, los precios siguen a los sueldos, y la inflación se arrastra aunque se deje de emitir. Así vivió Brasil treinta años. La Vara mira la causa (cuánto se gasta) y no la consecuencia (cuánto subieron los precios).

---

## 3. Cómo se mide

**Qué se suma.** Todo lo que se paga en el país en una semana, por cualquier medio, llevado a pesos y dividido por la población.

**Con qué fuentes.** Varias e independientes entre sí:

- Los pagos electrónicos de las redes privadas (tarjetas, transferencias, QR).
- El efectivo en circulación.
- Como control cruzado, la recaudación de los impuestos que gravan las transacciones. Esa recaudación se reparte todos los días entre la Nación y veinticuatro jurisdicciones que la vigilan porque cobran de ella `[E]`.

**Cómo se publica.**

- Un solo valor oficial por semana, calculado con una fórmula pública que cualquiera puede repetir.
- Se anuncia por adelantado: el valor de cada semana se conoce antes de que empiece.
- Se suaviza con un promedio de varias semanas y se le quita la estacionalidad con factores fijos, para que diciembre no suba todos los sueldos.
- Otros equipos calculan espejos. No definen el valor: lo auditan.

**Si hay un error.** No se corrige hacia atrás, porque lo liquidado está liquidado. Se corrige hacia adelante, y hay un responsable con nombre y un fondo para compensar.

**Quién lo calcula.** Antes de la ley, un consorcio que no ofrece ningún producto financiero. Después de la ley, un organismo estadístico autónomo, con el consorcio como auditor.

---

## 4. Cómo se usa

**En los contratos.** Un sueldo de 100 Varas se paga cada mes con los pesos (o los dólares) que valgan 100 Varas ese día.

**En los precios al mostrador.** No hace falta. Cada comerciante pone sus precios en lo que quiera. La Vara es para lo que dura, no para comprar un alfajor.

**En el ahorro y el crédito.** A plazo y calzados: quien ahorra a un año financia un crédito a un año. Los ofrecen entidades que ya tienen licencia. **No hay plata a la vista en Varas**, así que no hay nada contra qué correr.

- Un crédito en Varas sigue el ingreso del deudor promedio: la cuota no se escapa del sueldo.
- Un ahorro en Varas sigue el ingreso del país: gana en los años buenos y pierde en los malos.

**El piso.** Hay quien no puede compartir un golpe. La jubilación mínima y los planes sociales valen lo que resulte mayor entre su valor en Varas y una canasta básica de consumo. La diferencia la paga el Estado, a la vista.

---

## 5. El Estado y el peso

**Siguen existiendo.** No se cierra el banco central ni se reemplaza el peso. No hace falta reforma constitucional ni tocar la Carta Orgánica.

**Lo que cambia.**

- El Estado ya no puede bajar sus sueldos, jubilaciones y deudas dejando correr la inflación: están en Varas.
- Emitir solo le saca valor a los pesos que la gente tenga guardados. Si emite de más, la gente guarda menos pesos y paga con otra cosa.
- El déficit queda a la vista y sin atajo.

---

## 6. Las normas

Dos, de mayoría simple:

1. **Excepción a la prohibición de indexar** (Ley 23.928, arts. 7 y 10 `[V]`) para las obligaciones pactadas voluntariamente en una unidad definida por rasgos objetivos: pública, calculada por fórmula, sin emisor. La ley describe la unidad; no nombra a nadie.
2. **Libertad de medio de pago por ley.** Hoy está en un decreto de 2023 que el Senado rechazó y Diputados nunca trató `[P]`.

**Lo que se puede hacer antes de las normas.**

- Publicar la Vara. Publicar un índice es prácticamente inatacable `[P]`.
- Usarla en alquileres, donde hoy se admite cualquier índice `[V]`, aunque por un decreto precario.
- Mostrarla como dato en recibos de sueldo y usarla como referencia en negociaciones salariales, sin que obligue.

---

## 7. El camino

| Paso | Qué | De quién depende |
|---|---|---|
| 1 | Publicar la Vara todas las semanas, con la fórmula abierta | De quien lo impulse |
| 2 | Que aparezca como dato en recibos, billeteras y medios | De acuerdos privados |
| 3 | Alquileres en Varas; la Vara como referencia en paritarias | De las partes |
| 4 | Las dos normas | Del Congreso |
| 5 | Ahorro y crédito a plazo en Varas | De entidades con licencia |
| 6 | Sueldos, jubilaciones, impuestos y deuda pública en Varas | Del Estado y de los convenios |

Cada paso deja al país mejor que antes aunque el siguiente no llegue.

---

## 8. Lo que este diseño no tiene

Moneda propia, casas de entrada libre, reservas, retiro de saldos, cámara de liquidación, banco federal reducido, fecha para el fin del peso.

---

## 9. Puntos débiles que ya veo

1. **La regla es el nuevo poder.** Quien mide el gasto decide el salario real del país.
2. **Medir el gasto es más difícil que medir precios.** Cada vez más pagos son electrónicos, así que la medición crece más rápido que el gasto real. La informalidad y el efectivo se ven mal. Los pagos entre empresas se pueden contar dos veces.
3. **Se puede inflar con operaciones ficticias.** Tienen un costo, porque cada movimiento paga impuestos, pero no sé si alcanza.
4. **Llega tarde.** Entre que el gasto cae y la Vara baja pasan semanas. En ese hueco los sueldos siguen altos.
5. **Amplifica los auges.** Si entra plata de afuera y el gasto sube 30%, todos los contratos suben 30% solos.
6. **El ahorrista pierde en los años malos,** justo cuando el dólar gana. Puede no querer ahorrar en Varas.
7. **La gente piensa en dólares.** La Vara puede quedar para contratos y no entrar en la conversación.
8. **Es más difícil de explicar** que «compra siempre lo mismo».
9. **Si nadie sufre la inflación del peso, baja la presión contra ella.**
10. **El Estado, si no puede licuar ni financiarse, puede ir a una inflación altísima del peso** antes de ajustar.
11. **El piso de los más pobres lo paga el Estado** justo en los años en que tiene menos.
12. **Hay un antecedente incómodo.** La Argentina ya emitió títulos atados al producto y terminó en juicio por cómo lo midió `[E]`.

## 10. Preguntas abiertas

1. ¿El gasto por persona se puede medir cada semana con datos que el Estado no controle?
2. ¿La unidad debería mezclar gasto y precios para proteger más al ahorrista?
3. ¿Alcanza con contratos, o sin precios al mostrador en la unidad el mecanismo no funciona?
4. ¿Qué pasa cuando solo una parte del país la usa?
