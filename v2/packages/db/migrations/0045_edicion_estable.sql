ALTER TABLE "campana_ediciones" ADD COLUMN "edicion" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "campanas" ADD COLUMN "edicion" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "campanas" ADD COLUMN "ultima_revision_anterior" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
-- Antes de esta migración cada cambio de fase tenía su propio número en los
-- enlaces. Agrupar sólo revisiones CONSECUTIVAS con el mismo contrato. Conservar
-- como edición la primera revisión del grupo y reservar todos los alias previos.
WITH cambios AS (
  SELECT id, campana_id, revision,
    CASE WHEN contrato IS DISTINCT FROM lag(contrato) OVER (PARTITION BY campana_id ORDER BY revision)
      OR (estado='borrador' AND lag(estado) OVER (PARTITION BY campana_id ORDER BY revision)='cerrada')
      THEN revision END AS inicio
  FROM campana_ediciones
), grupos AS (
  SELECT id, max(inicio) OVER (PARTITION BY campana_id ORDER BY revision) AS edicion
  FROM cambios
)
UPDATE campana_ediciones h SET edicion = g.edicion FROM grupos g WHERE g.id = h.id;--> statement-breakpoint
UPDATE campanas c SET ultima_revision_anterior = c.revision,
  edicion = coalesce((SELECT h.edicion FROM campana_ediciones h
    WHERE h.campana_id = c.id AND h.revision = c.revision),c.revision);--> statement-breakpoint
UPDATE contribuciones c SET edicion = h.edicion FROM campana_ediciones h
  WHERE c.campana_id = h.campana_id AND c.edicion = h.revision AND c.edicion <> h.edicion;--> statement-breakpoint
UPDATE campana_devoluciones d SET edicion = h.edicion FROM campana_ediciones h
  WHERE d.campana_id = h.campana_id AND d.edicion = h.revision AND d.edicion <> h.edicion;
