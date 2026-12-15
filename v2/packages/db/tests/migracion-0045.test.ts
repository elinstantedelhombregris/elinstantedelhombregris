import { readFile } from 'node:fs/promises';

import pg from 'pg';
import { expect, it } from 'vitest';

const dsn = process.env.DATABASE_URL_DESCARTABLE;

// El search_path sólo incluye tablas temporales con el formato previo a 0045.
// Un savepoint comprueba que la reversión restaura los números publicados.
it.skipIf(!dsn)(
  'migra y revierte ediciones, respuestas y pedidos de revisión históricos',
  async () => {
    const migraciones = await Promise.all(
      ['0045_edicion_estable', '0046_revisiones_por_edicion', '0047_demora_devolucion'].map(
        (nombre) => readFile(new URL(`../migrations/${nombre}.sql`, import.meta.url), 'utf8'),
      ),
    );
    const cliente = new pg.Client({ connectionString: dsn });
    await cliente.connect();
    try {
      await cliente.query(`
      begin;
      set local search_path = pg_temp;
      create temp table campanas(id int, revision int);
      create temp table campana_ediciones(id int, campana_id int, revision int, contrato jsonb, estado text, fecha date);
      create temp table contribuciones(campana_id int, edicion int);
      create temp table campana_devoluciones(campana_id int, edicion int);
      create temp table revisiones_devolucion(campana_id int, creada_en date);
      insert into campanas values (1, 8), (2, 1);
      insert into campana_ediciones values
        (1,1,1,'{}','borrador','2026-01-01'),
        (2,1,2,'{}','abierta','2026-01-02'),
        (3,1,3,'{}','pausada','2026-01-03'),
        (4,1,4,'{}','abierta','2026-01-04'),
        (5,1,5,'{}','en_devolucion','2026-01-05'),
        (6,1,6,'{}','cerrada','2026-01-06'),
        (7,1,7,'{}','borrador','2026-01-07'),
        (8,1,8,'{}','abierta','2026-01-08');
      insert into contribuciones values (1,2),(1,4),(1,8);
      insert into campana_devoluciones values (1,5);
      insert into revisiones_devolucion values (1,'2026-01-06');
      savepoint anterior`);
      for (const migracion of migraciones) await cliente.query(migracion);
      const ediciones = async (tabla: string) =>
        (
          await cliente.query<{ edicion: number }>(`select edicion from ${tabla} order by edicion`)
        ).rows.map((r) => r.edicion);
      expect(await ediciones('campanas')).toEqual([1, 7]);
      expect(await ediciones('contribuciones')).toEqual([1, 1, 7]);
      expect(await ediciones('campana_devoluciones')).toEqual([1]);
      expect(await ediciones('revisiones_devolucion')).toEqual([1]);
      await cliente.query('rollback to savepoint anterior');
      expect(await ediciones('contribuciones')).toEqual([2, 4, 8]);
      expect(await ediciones('campana_devoluciones')).toEqual([5]);
    } finally {
      await cliente.query('rollback');
      await cliente.end();
    }
  },
);
