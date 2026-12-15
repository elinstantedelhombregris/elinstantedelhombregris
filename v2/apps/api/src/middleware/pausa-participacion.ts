import { getConfig } from '../lib/config.js';

import { HttpError } from './error-handler.js';

import type { RequestHandler } from 'express';

export function pausaActiva() {
  return new HttpError(
    503,
    'PARTICIPACION_EN_PAUSA',
    'Pausamos los aportes y la difusión. Podés consultar tu recibo, retirar o reportar un aporte.',
  );
}

// Antes de campo nativo y de las demás rutas de participación, incluido su control CSRF.
// Las lecturas de un aporte individual se limitan a su titular en senales/routes.
export const pausaParticipacion: RequestHandler = (req, res, next) => {
  if (!getConfig().pausaParticipacion || req.method === 'OPTIONS') {
    next();
    return;
  }
  const ruta = req.path.toLowerCase().replace(/\/+$/, '');
  const lectura = req.method === 'GET' || req.method === 'HEAD';
  if (
    req.method === 'DELETE' ||
    ruta === '/v1/pila/estado' ||
    ruta.startsWith('/v1/pila/reportes/') ||
    ruta === '/v1/civic/actor/olvidar' ||
    (lectura &&
      (ruta.startsWith('/v1/contribuciones/') ||
        (/^\/v1\/civic\/senales\/[^/]+$/.test(ruta) &&
          !['/v1/civic/senales/cola', '/v1/civic/senales/conteo'].includes(ruta))))
  ) {
    next();
    return;
  }

  if (
    /^\/(v1\/(contribuciones|pila|civic|exportaciones|vision|sintesis-nacional)|open-data\/dreams|analytics\/voces-recientes|campo-nativo)(\/|$)/.test(
      ruta,
    )
  ) {
    res.setHeader('Cache-Control', 'no-store');
    next(pausaActiva());
    return;
  }
  next();
};
