ALTER TABLE "revisiones_devolucion" ADD COLUMN "edicion" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
-- Las revisiones previas se enviaron contra la última consulta pública en ese momento.
-- El historial permite recuperar la edición incluso si se abrió otra más tarde.
UPDATE revisiones_devolucion r SET edicion = coalesce((
  SELECT h.edicion FROM campana_ediciones h
  WHERE h.campana_id = r.campana_id AND h.fecha <= r.creada_en
    AND h.estado NOT IN ('borrador', 'reuniendo', 'por_revisar')
  ORDER BY h.revision DESC LIMIT 1
), (SELECT c.edicion FROM campanas c WHERE c.id=r.campana_id), 1);
