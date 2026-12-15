import type { ResultadoOpinion, ValorDeOpinion } from '@v2/shared';

export interface AvisoDeRespuesta extends ResultadoOpinion {
  valor: ValorDeOpinion;
}

/** La confirmación es personal. Nunca revela cifras ni regiones de otros participantes. */
export function fraseDeAviso(a: AvisoDeRespuesta): string {
  return a.valor === 'paso' ? 'Pase guardado.' : 'Respuesta guardada.';
}
