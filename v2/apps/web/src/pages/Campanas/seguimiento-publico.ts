import { diaArgentino, SLUG_CAMPANA_NACIONAL } from '@v2/shared';
import { z } from 'zod';

import type { CampanaPublica } from '@v2/shared';

// Sólo material revisado para difusión pública. No usar este archivo para borradores,
// nombres de participantes ni constancias originales. Se publica con la web.
const fecha = z.string().date();
const texto = z.string().trim().min(1);
const informe = z
  .object({
    dia: fecha,
    lectura: texto,
    desacuerdo: texto,
    faltantes: texto,
    tarea: texto,
    reviso: texto,
    pedido: z
      .object({
        organismo: texto,
        punto: texto,
        estado: z.enum([
          'Presentado',
          'Recibido',
          'Respuesta parcial',
          'Rechazado',
          'Sin respuesta registrada',
          'Compromiso',
          'Resultado verificado',
        ]),
        fuente: z.string().url().startsWith('https://'),
        constancia: fecha.optional(),
        plazo: fecha.optional(),
        comprobado: fecha,
        siguiente: texto,
      })
      .strict()
      .optional(),
  })
  .strict()
  .refine(
    ({ dia, pedido: p }) =>
      !p ||
      (p.comprobado <= dia &&
        (!p.constancia || p.constancia <= p.comprobado) &&
        (p.estado !== 'Sin respuesta registrada' ||
          Boolean(p.constancia && p.plazo && p.constancia <= p.plazo && p.plazo < p.comprobado))),
    'Para informar silencio se necesita recepción comprobada, plazo vencido y revisión posterior.',
  );

export const seguimientoSchema = z
  .object({
    id: z.string().uuid(),
    edicion: z.number().int().positive(),
    proximo: fecha.nullable(),
    avances: z.array(informe),
  })
  .strict()
  .refine(
    ({ avances, proximo }) =>
      avances.every((a, i) => (avances[i - 1]?.dia ?? '') < a.dia && (!proximo || a.dia < proximo)),
    'Agregá cada avance en orden, con una fecha distinta y antes del próximo control.',
  );

// El equipo todavía no confirmó una sede ni un cronograma semanal.
const publicados = z.array(seguimientoSchema).parse([]);

export function seguimiento(c: Pick<CampanaPublica, 'id' | 'slug' | 'edicion' | 'revision'>) {
  if (c.slug !== SLUG_CAMPANA_NACIONAL) return null;
  return publicados.find((s) => s.id === c.id && s.edicion === (c.edicion ?? c.revision)) ?? null;
}

export function fechaDelAvance(c: CampanaPublica) {
  const proximo = seguimiento(c)?.proximo;
  if (proximo) return { fecha: proximo, vencido: proximo < diaArgentino() };
  return null;
}
