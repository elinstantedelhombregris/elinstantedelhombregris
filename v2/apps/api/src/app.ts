/**
 * Express app factory. Importable from tests without binding a port.
 */
import cookieParser from 'cookie-parser';
import express from 'express';

import { analyticsRouter } from './features/analytics/routes.js';
import { authEmailRouter } from './features/auth/email-routes.js';
import { googleRouter } from './features/auth/google/routes.js';
import { authRouter } from './features/auth/routes.js';
import { twoFactorRouter } from './features/auth/two-factor-routes.js';
import { blogRouter } from './features/blog/routes.js';
import { equipoRouter } from './features/campanas/equipo-routes.js';
import { campanasRouter } from './features/campanas/routes.js';
import { campoNativoRouter, dispositivosCampoRouter } from './features/campo-nativo/routes.js';
import { capacidadesRouter } from './features/capacidades/routes.js';
import { civicAssessmentRouter } from './features/civic-assessment/routes.js';
import { civicRouter } from './features/civic-map/routes.js';
import { coachingRouter } from './features/coaching/routes.js';
import { communityRouter } from './features/community/routes.js';
import { conciliacionRouter } from './features/conciliacion/routes.js';
import { contribucionesRouter } from './features/contribuciones/routes.js';
import { exportacionesRouter } from './features/exportaciones/routes.js';
import { faltasRouter } from './features/faltas/routes.js';
import { deliberacionFichasRouter } from './features/fichas/deliberacion-routes.js';
import { disenoFichasRouter } from './features/fichas/diseno-routes.js';
import { fichasRouter } from './features/fichas/routes.js';
import { gamificationRouter } from './features/gamification/routes.js';
import { lugarRouter } from './features/geo/lugar-routes.js';
import { geoRouter } from './features/geo/routes.js';
import { goalsRouter } from './features/goals/routes.js';
import { resultadosFichaRouter } from './features/iniciativas/resultados-ficha-routes.js';
import { iniciativasRouter } from './features/iniciativas/routes.js';
import { lifeAreasRouter } from './features/life-areas/routes.js';
import { mandatoRouter } from './features/mandato/routes.js';
import { cuentaCivicaRouter } from './features/mi-espacio/cuenta-routes.js';
import { miEspacioPublicoRouter, miEspacioRouter } from './features/mi-espacio/routes.js';
import { notificationsRouter } from './features/notifications/routes.js';
import { openDataRouter } from './features/open-data/routes.js';
import { gestionPilaRouter } from './features/pila/gestion-routes.js';
import { pilaRouter } from './features/pila/routes.js';
import { pulsoRouter } from './features/pulso/routes.js';
import { radiografiaRouter } from './features/radiografia/routes.js';
import { semillasRouter } from './features/semillas/routes.js';
import { gestionSenalesRouter } from './features/senales/gestion-routes.js';
import { senalesRouter } from './features/senales/routes.js';
import { sintesisNacionalRouter } from './features/sintesis-nacional/routes.js';
import { visionRouter } from './features/vision/routes.js';
import { logger } from './lib/logger.js';
import { csrfProtect } from './middleware/csrf.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { pausaParticipacion } from './middleware/pausa-participacion.js';
import { generalRateLimit } from './middleware/rate-limit.js';
import { requestId } from './middleware/request-id.js';
import { corsMiddleware, securityHeaders } from './middleware/security.js';
import { healthRouter } from './routes/health.js';

import type { Express } from 'express';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security must come first.
  app.use(securityHeaders());
  app.use(corsMiddleware());
  app.use(requestId());

  // Body parsing — 1 MB default. Routes that need more lift their own limit.
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));
  app.use(cookieParser());

  // Rate limiting after body parse so the limiter can see the request.
  app.use('/api', generalRateLimit());

  // Routes
  app.use('/api/health', healthRouter);
  app.use('/api', pausaParticipacion);

  // CSRF guard runs before all feature routers. Safe methods
  // (GET/HEAD/OPTIONS) and a small allow-list of public mutations
  // (login, register, password/email flows, 2fa/verify, anonymous
  // pulso + dream submission, blog view tracking) bypass the check.
  // Everything else must echo the eihg_csrf cookie value as
  // X-CSRF-Token. See middleware/csrf.ts for the allow-list.
  app.use('/api/campo-nativo', campoNativoRouter);
  app.use('/api', csrfProtect);
  app.use('/api/campo/dispositivos', dispositivosCampoRouter);
  app.use('/api', resultadosFichaRouter);

  // Auth routes. Most endpoints are exempted at the middleware level
  // (login/register/email/password/2fa-verify); refresh, logout, /me,
  // 2fa-setup/enable/disable require the CSRF header.
  app.use('/api/auth', authRouter);
  app.use('/api/auth', authEmailRouter);
  app.use('/api/auth', twoFactorRouter);
  app.use('/api/auth', googleRouter);

  // Feature routes. GETs pass through CSRF unchanged. Mutating
  // endpoints expect X-CSRF-Token + matching cookie.
  app.use('/api/iniciativas', iniciativasRouter);
  app.use('/api', pulsoRouter);
  app.use('/api/life-areas', lifeAreasRouter);
  app.use('/api/civic-assessment', civicAssessmentRouter);
  // Todo lo cívico cuelga del prefijo versionado que el móvil ya habla.
  app.use('/api/v1/civic', civicRouter);
  /**
   * Las señales del canon. Cuelgan del MISMO prefijo versionado que el mapa:
   * todo lo cívico vive bajo `/api/v1/civic`, y la app de campo ya habla ese
   * prefijo. Va después de `civicRouter` y no antes porque sus rutas no se
   * pisan —`/map/*` y `/capturas` contra `/senales`— y el orden explícito
   * evita que un `/senales/:id` futuro capture algo que no le toca.
   */
  app.use('/api/v1/civic', senalesRouter);
  app.use('/api/v1/civic', gestionSenalesRouter);
  // La Radiografía comparte el prefijo cívico y NO el router del mapa: no es
  // una sexta lente de `/el-mapa`, es una página propia con su propio estado
  // (spec `docs/specs/2026-08-12-la-radiografia.md` §12).
  app.use('/api/v1/civic/radiografia', radiografiaRouter);
  // El callejero del Estado, espejado. Mismo prefijo versionado y por la misma
  // razón: es contrato entre la web y la app de campo, no una vista de la web.
  app.use('/api/v1/geo', lugarRouter);
  app.use('/api/v1/geo', geoRouter);
  app.use('/api', goalsRouter);
  app.use('/api/coaching', coachingRouter);
  app.use('/api/blog', blogRouter);
  app.use('/api/community', communityRouter);
  app.use('/api/notifications', notificationsRouter);
  app.use('/api/open-data', openDataRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/gamification', gamificationRouter);
  app.use('/api/mandato', mandatoRouter);
  app.use('/api/semillas', semillasRouter);
  app.use('/api/v1/faltas', faltasRouter);
  app.use('/api/v1/capacidades', capacidadesRouter);
  app.use('/api/v1/sintesis-nacional', sintesisNacionalRouter);
  app.use('/api/v1/conciliacion', conciliacionRouter);
  app.use('/api/v1/fichas', deliberacionFichasRouter);
  app.use('/api/v1/fichas', disenoFichasRouter);
  app.use('/api/v1/fichas', fichasRouter);
  app.use('/api/v1/campanas', campanasRouter);
  app.use('/api/v1/contribuciones', contribucionesRouter);
  app.use('/api/v1/pila', pilaRouter);
  app.use('/api/v1/gestion/pila', gestionPilaRouter);
  app.use('/api/v1/vision', visionRouter);
  app.use('/api/v1/equipo', equipoRouter);
  app.use('/api/v1/mi-espacio', miEspacioPublicoRouter);
  app.use('/api/v1/mi-espacio', cuentaCivicaRouter);
  app.use('/api/v1/mi-espacio', miEspacioRouter);
  app.use('/api/v1/exportaciones', exportacionesRouter);

  // Tail middleware
  app.use(notFoundHandler());
  app.use(errorHandler());

  logger.debug('Express app constructed');
  return app;
}
