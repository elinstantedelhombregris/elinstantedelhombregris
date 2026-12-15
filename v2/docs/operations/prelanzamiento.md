# Preparar el ensayo de Mi Argentina ideal

**Corte del 15 de diciembre de 2026. Ensayo aislado, con adultos y ejemplos ficticios.** No hay pruebas humanas, organización anfitriona ni fecha de avance verificadas. No hay autorización para abrir la campaña a datos reales. Este archivo se usa junto con el [plan](../analisis/2026-12-15-revision-lanzamiento/README.md), el [guion de campo](../analisis/2026-12-15-revision-lanzamiento/piloto.md) y la [operación de campañas](campana-nacional.md).

## Qué cambió al releer al Hombre Gris

[Persona](../../../PERSONA_HOMBRE_GRIS.md) y [perfil](../../../PERFIL_HOMBRE_GRIS.md) dan cuatro pruebas de coherencia.

| Principio | En la plataforma | Qué comprobar en persona |
| --- | --- | --- |
| Dignidad y amabilidad | Espejo voluntario. Escribir, disentir, pasar, retirarse y reportar sin dar explicaciones al grupo. | Después de decir que no, ¿te sentiste tratado con el mismo respeto? |
| Humildad y precisión | Recibo, aviso de errores, límites de los recuentos y objeción privada a la lectura del equipo. | ¿Podés señalar qué conclusión cambiarías y a quién pedirle una corrección? |
| Responsabilidad propia y colectiva | Una tarea opcional en parejas al terminar. El pedido y la firma tienen autorizaciones distintas. | ¿Qué pudieron comprobar juntos? ¿Qué sigue siendo responsabilidad del organismo? |
| Liderazgo distribuido | Facultades y dependencias explícitas. Otra persona revisa las medidas de moderación. | ¿Puede coordinar otro equipo sin Juan, con acceso autorizado, y devolver un resultado incómodo? |

La idea de que puede haber mucho en común es una hipótesis. Guardar también el desacuerdo y los costos que recaen sobre otros. El ensayo sigue siendo válido si dos personas concluyen que no comparten una solución.

## Modo de la web pública

En producción y en Vercel, la API activa la demo por defecto. Verificar que `GET /api/v1/pila/estado` devuelva `demo: true`. La portada y los enlaces directos ofrecen una práctica local para mayores de 18 años. La revisión, la elección de lectura, el recibo y las tres opiniones son de ejemplo. No hay búsqueda por texto, registro de tarjetas, guardado de borradores, adhesión, publicación ni envío de esas respuestas. El sitio sigue mostrando el estado y la lectura real de la campaña por separado.

La API rechaza también los envíos de clientes antiguos a la campaña nacional, los sueños sin campaña y las escrituras de Mirar. Sigue admitiendo retiros, reportes y otras actividades independientes de la demo. La pausa de emergencia tiene prioridad sobre la demo.

Para probar el circuito completo con persistencia, usar una base de ensayo separada con `MI_ARGENTINA_DEMO=0`. Antes de habilitar datos reales deben resolverse las condiciones pendientes, actualizarse los avisos al público y verificarse la atención y la devolución. No reutilizar los ejemplos como aportes.

## Antes de abrir una sesión

1. Identificar versión servida, entorno, base, personas de guardia y relevo. Usar una base descartable y correo, integraciones y notificaciones de prueba. Confirmar que no hay conexión con producción. Usar navegadores separados. No mezclar estas entradas con una edición real.
2. Revisar las migraciones 0045–0047 y el [ensayo de reversión](campana-nacional.md#ensayo-de-migración-y-reversión). Verificar enlaces previos, última revisión de cada edición, respuestas, cambios de etapa, correcciones, retiros y exportaciones. Investigar filas ambiguas antes de cambiar una base que contenga información real. Repetir restauración con una copia autorizada y verificar que nada retirado vuelva a aparecer.
3. Dejar `PROPUESTAS_PUBLICAS=0`. El cambio de etapa sigue siendo manual. En una prueba aislada, habilitar recepción sólo en el entorno de ensayo. El control de 18 años es declarativo. No se solicita documento de identidad.
4. Probar dos frases y descartar una. Comparar la vista previa y la carga final. Usar búsqueda voluntaria sólo con texto ficticio. Probar texto reservado y público, edición con una segunda pestaña abierta, respuesta sobre versión anterior, retiro después de responder, descargas y ruta compartida. Verificar que nunca se envíe automáticamente la frase eliminada.
5. En un teléfono físico y otro navegador, ensayar teclado, lector de pantalla, conexión lenta y corte de red. Revisar que el pase no figure como rechazo, que una opinión pendiente no se confirme, que se pueda omitir la provincia y que tras cerrar la pantalla no quede encendida la cámara. Ensayar el [encuentro de veinte minutos](../analisis/2026-12-15-revision-lanzamiento/encuentro.md) con permiso aparte. Registrar únicamente lo acordado en el guion.

## Interrumpir la recepción y la difusión

- Ante exposición de datos, primero proteger a la persona. Retener el aporte en `/gestion/pila` si corresponde. Verificar también sus otras lecturas. Si el alcance es incierto, detener las invitaciones y configurar `PAUSA_PARTICIPACION=1` en todas las instancias de API. Reiniciar o desplegar la configuración y esperar que salgan las instancias anteriores. No hay interruptor remoto instantáneo.
- Comprobar `GET /api/v1/pila/estado`. Debe responder con `pausa: true` y `hayTarjetas: false` sin crear actor. En la API verificar el error 503 `PARTICIPACION_EN_PAUSA` en tandas, opiniones, contribuciones, mapa, detalle de terceros, visión, descargas públicas y campo nativo. Ensayar el enlace del autor, retiro, reporte y gestión. Conservar acceso a la devolución y a la cuenta.
- El control cubre los canales de participación enumerados. Revisar también otras publicaciones, copias estáticas, trabajos de fondo, cachés, archivos ya descargados y comunicaciones externas. Detener tareas afectadas e invalidar copias bajo control del equipo. Lo que ya guardaron terceros puede seguir circulando. Registrar alcance, decisión, hora, medidas y próxima revisión sin copiar textos personales en el registro público.
- Recibir reportes o apelaciones sin cuenta por elinstantedelhombregris777@gmail.com. Documentar motivo y revisión independiente. Un aviso sobre datos personales requiere atención aun sin reunir el umbral automático. Ensayar una crítica legítima, un daño, reportes coordinados y una persona revisora con conflicto. La persona que tomó la medida no decide su propia apelación.
- Reabrir sólo después de comprobar la corrección en todas las lecturas afectadas, confirmar guardia y guardar la decisión. Desactivar la pausa en todas las instancias, verificar el estado y repetir la prueba aislada. Una pausa no sustituye el cierre de recepción por fecha de campaña.

## Publicar un avance semanal

La página de devolución muestra los avances de esa campaña y edición. La portada y el recibo muestran la próxima fecha confirmada. Mientras no haya una, se dice expresamente. La devolución del contrato conserva su propia fecha y, si se demora, se informa el motivo y la fecha nueva en el historial.

Una persona edita el registro público en [seguimiento-publico.ts](../../apps/web/src/pages/Campanas/seguimiento-publico.ts) y otra revisa el cambio antes de publicar la web. Agregar a `publicados` una entrada por identificador real de campaña y edición, con `proximo` y una lista de `avances` en orden de fecha. Conservar las versiones anteriores. Cada avance registra lectura, desacuerdo, voces ausentes, tarea voluntaria y revisión. No subir datos privados, números de expediente que identifiquen personas ni adjuntos originales. La validación del formato no comprueba por sí sola la veracidad o el permiso de publicación.

Antes de enviar un pedido, completar la [ficha de decisión](../analisis/2026-12-15-revision-lanzamiento/pedido.md) y reunir el permiso específico para la versión y el organismo. Para publicar, usar una fuente revisada y expurgada. Si la entrega es incierta, dejarla como presentada. Sólo informar falta de respuesta cuando se confirmó recepción, venció el plazo y se volvió a consultar la vía correspondiente. Publicar rectificaciones con fecha. El equipo puede continuar por la vía cívica aplicable y coordinar una tarea segura en paralelo.

## Verificación técnica desde v2

- `pnpm type-check`, `pnpm lint`, `pnpm test:unit`, `pnpm test:scripts` y `pnpm build`.
- `bash scripts/test/integracion-local.sh` prepara bases temporales de PostgreSQL. No usar credenciales productivas.
- Con la web compilada servida sólo en loopback, correr `PLAYWRIGHT_BASE_URL=http://127.0.0.1:58193 pnpm exec playwright test tests/e2e/home.spec.ts tests/e2e/mi-argentina-ideal.spec.ts --workers=2`. Las pruebas de participación usan una API simulada. No habilitar servicios productivos.
- `node --import tsx scripts/simulacion/ensayo-piloto.ts` separa entregas, opiniones, pases y entradas pendientes con datos ficticios. Guardar denominadores y límites de atribución. Completar a mano los totales de invitaciones con el protocolo de campo. No cargar identificadores personales.

### Resultado local del 15 de diciembre

Pasaron la compilación, los tipos, el lint configurado, 2.838 pruebas unitarias de los paquetes web, API, lógica, base y contratos, 267 de scripts y nueve recorridos de Chromium contra la compilación local. La integración más reciente pasó 812 pruebas en dos bases descartables, con 20 omitidas. La prueba de calendario sólo comprueba la descarga y el formato, sin importar el evento en una agenda externa. El navegador simulado no reemplaza al teléfono físico.

Dos ejecuciones previas fallaron de forma intermitente al leer o corroborar una señal recién emitida. En una repetición también fallaron la cola y el control de una confirmación duplicada. La ejecución completa posterior y seis repeticiones con diagnóstico pasaron. Las dos suites ahora usan el servidor HTTP persistente del proyecto (D-129). Pasaron otras seis ejecuciones de 43 pruebas cada una, sin reintentos ni cambios en los estados esperados. La causa original sigue sin determinar.

## Condiciones que siguen abiertas

- [ ] Repetir alta, lectura, cola y doble confirmación del mapa en preproducción. Conservar sólo código de respuesta, versión y hora ante un error. Verificar que quien repite no sume dos veces, que la dirección protegida no se exponga y que las lecturas de dos navegadores concuerden.

- [ ] Verificar responsable y domicilio públicos, registro aplicable, tratamiento de opiniones y datos sensibles, destinatarios, transferencias y conservación. Probar ambos correos. Revisar y actualizar la política y los textos del ensayo antes de aceptar datos reales.
- [ ] Confirmar titular, relevo, horarios de atención, revisión independiente, costos, origen de fondos y conflictos. Definir la primera fecha del avance con el equipo que la cumplirá.
- [ ] Auditar producción y material previo, ensayar copia y restauración, comprobar moderación y pausa con operadores reales, incluidos medios de comunicación alternativos.
- [ ] Completar las dos rondas de usabilidad, cooperación en parejas y pruebas en dispositivos físicos. Corregir fallas críticas y repetir el recorrido.
- [ ] Sólo después, organizar el piloto acotado con aportes genuinos y autorizados. No mezclar materiales de prueba. Registrar dos devoluciones comprobables y el relevo antes de ampliar la invitación.
