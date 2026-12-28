import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { fusionar, leerDeudas } from '../leer-deudas';

const RUTA_REAL = new URL('../../../../docs/DEUDAS.md', import.meta.url).pathname;

/**
 * El parser de `docs/DEUDAS.md` (`docs/specs/2026-08-12-lo-que-falta.md` §2.7).
 *
 * Se prueba contra cadenas mínimas Y contra el archivo real, porque el archivo
 * real es el único que tiene la plantilla `D-0NN` de la sección «Cómo se usa»,
 * la tabla del índice, y las dos formas distintas de escribir «resuelta». Los
 * tres rompen un parser ingenuo, y ninguno se le ocurre a nadie en abstracto.
 */
describe('leerDeudas', () => {
  it('lee id, título, severidad y estado de una entrada', () => {
    const [deuda] = leerDeudas(`
### D-007 · Dos majors de \`@types/react\` conviven por parche de pnpm

**Dónde:** \`v2/package.json\`
**Encontrada:** 2026-08-01, mirando el lockfile
**Severidad:** media
**Estado:** abierta

El parche fija la versión exacta.
`);

    expect(deuda?.idPublico).toBe('D-007');
    expect(deuda?.titulo).toBe('Dos majors de `@types/react` conviven por parche de pnpm');
    expect(deuda?.severidad).toBe('media');
    expect(deuda?.resuelta).toBe(false);
    expect(deuda?.cuerpo).toContain('El parche fija la versión exacta.');
  });

  it('reconoce las dos formas de decir resuelta que el archivo usa', () => {
    const tachada = leerDeudas(
      '### D-001 · Algo\n\n**Severidad:** alta\n**Estado:** ~~abierta~~ → **resuelta 2026-08-01**, ver [Resueltas](#resueltas)\n',
    );
    expect(tachada[0]?.resuelta).toBe(true);

    const directa = leerDeudas('### D-002 · Otra\n\n**Estado:** resuelta\n');
    expect(directa[0]?.resuelta).toBe(true);

    const abierta = leerDeudas('### D-003 · Otra más\n\n**Estado:** abierta\n');
    expect(abierta[0]?.resuelta).toBe(false);
  });

  /**
   * Las dos formas del archivo que contienen la palabra «resuelta» y son
   * deudas ABIERTAS. Se prueban con el texto literal de D-029 y D-014 porque
   * un parser que busca la palabra suelta las da por cerradas — y ése es el
   * error en la peor dirección: el registro público diría que algo está hecho
   * cuando no lo está.
   */
  it('no da por resuelta una que dice explícitamente que no lo está (D-029)', () => {
    const [deuda] = leerDeudas(
      '### D-029 · Algo\n\n**Severidad:** alta\n**Estado:** abierta (rodeada por el bundle del ADR 0008 D7, no resuelta)\n',
    );
    expect(deuda?.resuelta).toBe(false);
  });

  it('«parcialmente resuelta» es abierta: a medio arreglar todavía le falta a alguien (D-014)', () => {
    const [deuda] = leerDeudas(
      '### D-014 · Algo\n\n**Severidad:** alta\n**Estado:** **parcialmente resuelta 2026-08-02** — las fugas conocidas están tapadas; la causa de fondo sigue\n',
    );
    expect(deuda?.resuelta).toBe(false);
  });

  it('la tercera forma: el campo se llama «Encontrada y resuelta» (D-012)', () => {
    const [deuda] = leerDeudas(
      '### D-012 · Algo\n\n**Encontrada y resuelta:** 2026-08-01, verificando el arreglo de D-001\n**Dónde:** `x.geojson`\n',
    );
    expect(deuda?.resuelta).toBe(true);
  });

  it('«RESUELTA» en mayúsculas con la explicación pegada también cuenta (D-025)', () => {
    const [deuda] = leerDeudas(
      '### D-025 · Algo\n\n**Severidad:** baja\n**Estado:** RESUELTA 2026-08-04 — de rebote, al sacar la dependencia\n',
    );
    expect(deuda?.resuelta).toBe(true);
  });

  it('la quinta forma: un campo «Cómo se arregló», sin línea de estado (D-016)', () => {
    const [deuda] = leerDeudas(
      '### D-016 · Algo\n\n**Encontrada:** 2026-08-03\n**Cómo se arregló (2026-08-03):** la segunda pasó a D-019\n',
    );
    expect(deuda?.resuelta).toBe(true);
  });

  it('«Por qué no se arregla acá» NO cierra nada — es la coartada de una abierta (D-032)', () => {
    const [deuda] = leerDeudas(
      '### D-032 · Algo\n\n**Severidad:** media\n**Estado:** abierta\n\n**Por qué no se arregla acá:** mezcla dos causas de cambio.\n**Qué haría falta:** reescribir las cuatro glosas.\n',
    );
    expect(deuda?.resuelta).toBe(false);
  });

  /**
   * El presente contra el pasado. «Cómo se arregla» es la receta para
   * arreglarla; «Cómo se arregló» es el acta de que se arregló. Un metro que
   * no los distinga cierra deudas abiertas leyendo su propia solución.
   */
  it('«Cómo se arregla» en presente no cierra nada, y el Estado manda sobre él (D-028)', () => {
    const [deuda] = leerDeudas(
      '### D-028 · Algo\n\n**Severidad:** media\n**Estado:** abierta\n**Cómo se arregla:** la tarea de cabecera va antes que la de contenido.\n',
    );
    expect(deuda?.resuelta).toBe(false);
  });

  it('un «Cómo se arregló» en pasado sí cierra, pero pierde contra un Estado abierta', () => {
    expect(leerDeudas('### D-040 · Algo\n\n**Cómo se arregló:** se hizo así\n')[0]?.resuelta).toBe(
      true,
    );
    expect(
      leerDeudas('### D-041 · Algo\n\n**Estado:** abierta\n**Cómo se arregló:** parte de esto\n')[0]
        ?.resuelta,
    ).toBe(false);
  });

  it('lee la severidad aunque la línea siga con una explicación', () => {
    const [deuda] = leerDeudas(
      '### D-032 · Algo\n\n**Severidad:** media — no rompe ninguna guardia ni ningún build\n**Estado:** abierta\n',
    );
    expect(deuda?.severidad).toBe('media');
  });

  it('devuelve severidad nula cuando la entrada no la declara', () => {
    const [deuda] = leerDeudas('### D-004 · Algo\n\n**Estado:** abierta\n');
    expect(deuda?.severidad).toBeNull();
  });

  it('descarta la plantilla D-0NN de «Cómo se usa»', () => {
    const deudas = leerDeudas(
      '### D-0NN · Título en una línea\n\n**Estado:** abierta\n\n### D-005 · Real\n\n**Estado:** abierta\n',
    );
    expect(deudas.map((d) => d.idPublico)).toEqual(['D-005']);
  });

  it('una cabecera de sección corta la entrada anterior', () => {
    const deudas = leerDeudas(
      '### D-006 · Una\n\nsu prosa\n\n## Resueltas\n\ntexto que no es de nadie\n',
    );
    expect(deudas).toHaveLength(1);
    expect(deudas[0]?.cuerpo).not.toContain('texto que no es de nadie');
  });

  it('no lee nada de un archivo sin entradas', () => {
    expect(leerDeudas('# Deudas\n\nSin entradas todavía.\n')).toEqual([]);
  });
});

describe('fusionar', () => {
  /**
   * Éste es el caso que se rompió de verdad. La sección «Resueltas» del
   * archivo repite la deuda con `**Resuelta:**` y `**Cómo:**` y **sin**
   * `**Severidad:**` ni `**Estado:**`. Un «gana la última» devolvía las cuatro
   * deudas resueltas del archivo como abiertas y sin severidad.
   */
  it('fusiona la entrada del cuerpo con su copia de «Resueltas» sin perder ninguna de las dos', () => {
    const deudas = leerDeudas(
      [
        '### D-009 · Una',
        '',
        '**Severidad:** alta',
        '**Estado:** ~~abierta~~ → **resuelta 2026-08-01**',
        '',
        'lo que estaba roto',
        '',
        '## Resueltas',
        '',
        '### D-009 · Una',
        '',
        '**Resuelta:** 2026-08-01',
        '**Cómo:** se arregló así',
        '',
        'el relato del arreglo',
        '',
      ].join('\n'),
    );
    expect(deudas).toHaveLength(2);

    const [unica] = fusionar(deudas);
    expect(unica?.resuelta).toBe(true);
    expect(unica?.severidad).toBe('alta');
    expect(unica?.cuerpo).toContain('lo que estaba roto');
    expect(unica?.cuerpo).toContain('el relato del arreglo');
  });

  it('la copia de «Resueltas» sola ya cuenta como resuelta, sin línea de estado', () => {
    const [deuda] = leerDeudas(
      '### D-010 · Otra\n\n**Resuelta:** 2026-08-02\n**Cómo:** se borró\n',
    );
    expect(deuda?.resuelta).toBe(true);
  });

  it('no toca las que aparecen una sola vez', () => {
    const unicas = fusionar(
      leerDeudas('### D-011 · Sola\n\n**Severidad:** baja\n**Estado:** abierta\n'),
    );
    expect(unicas).toHaveLength(1);
    expect(unicas[0]?.resuelta).toBe(false);
    expect(unicas[0]?.severidad).toBe('baja');
  });
});

describe('contra el docs/DEUDAS.md real', () => {
  const deudas = fusionar(leerDeudas(readFileSync(RUTA_REAL, 'utf8')));

  it('lee todas las entradas y ninguna es la plantilla', () => {
    expect(deudas.length).toBeGreaterThanOrEqual(30);
    expect(deudas.map((d) => d.idPublico)).not.toContain('D-0NN');
  });

  it('todos los ids son únicos y tienen la forma D-0NN', () => {
    const ids = deudas.map((d) => d.idPublico);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^D-\d{3,6}$/);
  });

  it('ninguna entrada queda sin título ni sin cuerpo', () => {
    for (const deuda of deudas) {
      expect(deuda.titulo.length, deuda.idPublico).toBeGreaterThan(0);
      expect(deuda.cuerpo.length, deuda.idPublico).toBeGreaterThan(0);
    }
  });

  it('hay resueltas y hay abiertas — si no, el parser está leyendo el estado mal', () => {
    expect(deudas.filter((d) => d.resuelta).length).toBeGreaterThan(0);
    expect(deudas.filter((d) => !d.resuelta).length).toBeGreaterThan(0);
  });

  // Estuvo abierta hasta el 12/8/2026, y este test la fijaba abierta. La cerró
  // el plan `docs/plans/2026-08-12-teselas-propias.md`: el mapa dejó de pedirle
  // teselas a CARTO y tipografías a openmaptiles.org. Se deja anclada acá —
  // ahora del otro lado— porque sigue siendo el ejemplo de una entrada que el
  // parser tiene que leer bien.
  it('D-003 quedó resuelta y es la de los CDN de terceros', () => {
    const d003 = deudas.find((d) => d.idPublico === 'D-003');
    expect(d003?.resuelta).toBe(true);
    expect(d003?.titulo).toContain('CDN de terceros');
  });

  /**
   * Las cuatro que el archivo real escribe de forma distinta, ancladas contra
   * el archivo real y no contra una cadena de laboratorio. Si alguien reescribe
   * una de estas entradas y le cambia la forma, este test lo dice.
   */
  it('clasifica bien las cuatro formas raras del archivo real', () => {
    const estado = (id: string) => deudas.find((d) => d.idPublico === id)?.resuelta;
    expect(estado('D-001'), 'tachada → resuelta').toBe(true);
    expect(estado('D-012'), 'campo «Encontrada y resuelta»').toBe(true);
    // D-014 fue el ejemplo hasta que se cerró (23/9/2026); D-005 tiene hoy la misma forma.
    expect(estado('D-005'), 'parcialmente resuelta = abierta').toBe(false);
    expect(estado('D-029'), 'abierta (…, no resuelta)').toBe(false);
  });

  /**
   * **La lista se escribe a mano y por eso se pone vieja sola.**
   *
   * Estuvo en rojo desde el 2026-08-14 hasta el 2026-08-18 sin que nadie lo
   * viera: otra sesión cerró D-062, D-065, D-066 y D-067 y no pasó por acá. Es
   * la forma de [D-013](../../../../docs/DEUDAS.md) —un total a mano que se
   * rompe cada vez— aplicada a un registro que crece todas las semanas.
   *
   * Se deja a mano igual, y a propósito: un test que contara `filter(resuelta)`
   * contra sí mismo no comprobaría nada. Lo que esta lista compra es que cerrar
   * una deuda **obligue a tocar dos archivos**, y el segundo es el que hace
   * mirar si de verdad está cerrada.
   */
  it('las resueltas del archivo son exactamente estas', () => {
    expect(
      deudas
        .filter((d) => d.resuelta)
        .map((d) => d.idPublico)
        .sort(),
    ).toEqual([
      'D-001',
      'D-002',
      'D-003',
      // Cerradas el 22/9/2026 con las capas de límites del IGN; D-005 quedó parcial (la unión municipal no está verificada).
      'D-004',
      'D-009',
      'D-011',
      'D-012',
      'D-014', // 23/9/2026: la guardia de base remota y la suite contra Postgres descartable.
      'D-016',
      'D-019',
      'D-020',
      'D-025',
      // Cerrada el 22/9/2026: la segunda D-028 pasó a D-088 y la guardia de v1 volvió a verde.
      'D-046',
      'D-048',
      'D-049',
      // Cerrada el 2026-08-13 por la Tarea 6 del Ciclo 1 de entrenamientos: el
      // minutaje pasó a calcularse del cuerpo y los 31 `course.json` bajaron de
      // 3.163 minutos a 957.
      // D-052, D-054, D-055, D-056 y D-061: cerradas el 22/9/2026 por el Ciclo 1
      // de los entrenamientos (cola y texto repetido, voseo adjudicado a mano,
      // fuentes y puentes en las 329 lecciones); D-055 y D-061 ya estaban
      // resueltas en el corpus y nadie las había marcado.
      'D-052',
      'D-053',
      'D-054',
      'D-055',
      'D-056',
      'D-061',
      // Las cuatro siguientes las cerró la sesión de `senales` entre el 13 y el
      // 14 de agosto de 2026, y ninguna pasó por esta lista: el endpoint que
      // dejaba elegir la protección, el test que escribía en la base real, el
      // CHECK a medio comprobar y el recibo que describía la fila que llegó.
      'D-062',
      'D-065',
      'D-066',
      'D-067',
      // Cerradas el 16 y el 18 de agosto de 2026 en La Radiografía: la página
      // leía `dreams`, una tabla retirada (`0c39d557`), y dos cifras de la
      // tabla del ejemplo seguían en pantalla sin decir nada (`ea4a76b5`).
      'D-068',
      'D-072',
      // D-076 y D-092: PLANGEO v1.2 publicado y cinco datos de PLANes corregidos en el taller (23/9/2026).
      'D-076',
      // Cerradas el 2 de septiembre de 2026 por los arreglos de la auditoría de
      // diseño (`114e07ca`) — y tampoco pasaron por acá: CI estaba en rojo en
      // los tests de la web y este paso ni llegaba a correr.
      'D-078',
      'D-079',
      'D-080',
      'D-081',
      'D-082',
      // Cerradas el 22 de septiembre de 2026: el mapa distingue un fallo de un
      // vacío, cuenta sobre el corpus entero y no sobre una página, el mandato
      // no compensa necesidades con recursos, el sello no dice «auditado» y
      // publicar ya no exige ceder el texto.
      'D-083',
      'D-084',
      'D-085',
      'D-086',
      'D-087',
      // D-091 y D-093: el cuerpo de las 329 lecciones, verificado curso por curso (23/9/2026).
      'D-091',
      'D-092',
      'D-093',
      'D-094', // 23/9/2026: el minutaje toca sólo lo que cambia.
      'D-095',
      'D-099',
      'D-100',
      'D-101',
      'D-104', // La limpieza de pruebas conserva datos ajenos y elimina sus propios procesos públicos.
      // 9/11/2026: Mi espacio lista lo publicado sin cuenta (`a075b29d`). Se cerró sin pasar por esta lista.
      'D-107',
      'D-121', // 27/10/2026: la campaña nacional sembrada y abierta en producción.
      'D-130', // Membresías atómicas, contadores conciliados y errores visibles en iniciativas.
      // Cerradas el 20/10/2026 al integrar Mi Argentina ideal: el enlace a una
      // síntesis que no existía, las tres preguntas de la campaña nacional, la
      // lectura asistida que mandaba texto afuera, la adhesión sobre un aporte
      // retirado o propio y la regla de qué aportes entran escrita dos veces.
      'D-133',
      'D-134',
      'D-136',
      'D-137',
      'D-140',
      'D-146', // 20/10/2026: CORS acepta el propio sitio sin depender de la lista.
      // 9/11/2026: un aporte retirado deja de sumar en el conteo (`db1c6124`). Tampoco pasó por acá.
      'D-148',
      // 26/11/2026: cada crónica con su vista previa al compartirla (`1b4a3ba0`), comprobada en producción.
      'D-149',
      // 10/11/2026: la función de Vercel suelta la consulta del runtime (`51f6589a`); comprobado en producción.
      'D-156',
      // 2026-11-10: los defectos chicos del relevamiento de diseño, cada uno con su test y comprobado en
      // producción: el kit de prensa, la cuenta de días, los enlaces pegados y el crédito del mapa.
      'D-157',
      'D-158',
      'D-159',
      'D-160',
      'D-162', // 2026-11-10: el pie le pasa la página a «Lo que falta». D-161 sigue abierta: borra datos.
      'D-164', // 2026-11-10: el mapa deja de pedirle un complemento a api.mapbox.com.
      // 2026-11-11: de la auditoría de campañas y de Mi Argentina ideal, lo que no pedía una decisión.
      // «Completar los de tu región» y el candado de la fecha, con sus pruebas de integración; la cinta
      // de la portada, comprobada en producción. D-168, D-170 y D-171 quedaron parciales: siguen abiertas.
      'D-166',
      'D-167',
      'D-172',
      'D-181', // 2026-11-11: las pruebas de punta a punta vuelven a correr en CI (22 corridas, 21 pasan).
    ]);
  });
});
