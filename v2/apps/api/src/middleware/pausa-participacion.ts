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

export function demoActiva() {
  return new HttpError(
    409,
    'MI_ARGENTINA_DEMO',
    'Mi Argentina ideal está en modo demostración. El ejemplo no se guardó ni se publicó. Recargá la página para probarlo.',
  );
}

// Antes de campo nativo y de las demás rutas de participación, incluido su control CSRF.
// Las lecturas de un aporte individual se limitan a su titular en senales/routes.
export const pausaParticipacion: RequestHandler = (req, res, next) => {
  const { pausaParticipacion, miArgentinaDemo } = getConfig();
  const ruta = req.path.toLowerCase().replace(/\/+$/, '');
  if (!pausaParticipacion) {
    // Las tandas también escriben (actor y exposición). Los reportes siguen habilitados.
    if (
      miArgentinaDemo &&
      ((req.method === 'POST' &&
        ['/v1/pila/tandas', '/v1/vision/parecidos', '/open-data/dreams'].includes(ruta)) ||
        (req.method === 'PUT' &&
          (ruta.startsWith('/v1/pila/opiniones/') || ruta === '/v1/pila/duelos')))
    ) {
      res.setHeader('Cache-Control', 'no-store');
      next(demoActiva());
      return;
    }
    next();
    return;
  }
  const lectura = req.method === 'GET' || req.method === 'HEAD';
  if (
    req.method === 'OPTIONS' ||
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
