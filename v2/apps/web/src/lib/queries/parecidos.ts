import { useMutation } from '@tanstack/react-query';
import { opinionSchema, TOPE_PARECIDOS } from '@v2/shared';

import { escribir } from './participacion';

import type { AporteParecido, ResultadoOpinion } from '@v2/shared';

/**
 * Aportes parecidos a lo que la persona está escribiendo (spec §3, entrega 2).
 *
 * Sólo por acción explícita. La frase no forma parte de una clave de caché,
 * no se reintenta al recuperar la red y no se consulta al recuperar el foco.
 */
export function useParecidos() {
  return useMutation({
    mutationFn: async (texto: string) => {
      const resultados = await escribir<AporteParecido[]>('post', '/api/v1/vision/parecidos', {
        texto,
      });
      return resultados.slice(0, TOPE_PARECIDOS);
    },
    retry: false,
    networkMode: 'always',
    gcTime: 0,
  });
}

/** «Me sumo»: cuenta como «Yo también» en Mirar (`PUT /api/v1/pila/opiniones/:id`). */
export function useSumarmeAParecido() {
  return useMutation({
    mutationFn: (v: { id: string; textoVisto: string; provinciaId: number | null }) =>
      escribir<ResultadoOpinion>(
        'put',
        `/api/v1/pila/opiniones/${encodeURIComponent(v.id)}`,
        opinionSchema.parse({
          valor: 'acuerdo',
          provinciaId: v.provinciaId,
          textoVisto: v.textoVisto,
        }),
      ),
  });
}
