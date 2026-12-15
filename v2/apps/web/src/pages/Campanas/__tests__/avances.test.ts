import { describe, expect, it } from 'vitest';

import { seguimientoSchema } from '../seguimiento-publico';

const registro = { id: 'd7a28299-f68d-44d4-9393-12ae8bddb2bf', edicion: 1, proximo: '2027-01-27' };
const avance = {
  dia: '2027-01-20',
  lectura: 'Dos alternativas',
  desacuerdo: 'Costo',
  faltantes: 'Personal',
  tarea: 'Verificar horarios',
  reviso: 'Equipo de prueba',
};
const pedido = {
  organismo: 'Oficina de prueba',
  punto: 'Horarios',
  estado: 'Sin respuesta registrada',
  fuente: 'https://example.org/1',
  comprobado: '2027-01-19',
  siguiente: 'Consultar el expediente',
};
describe('seguimiento público del piloto', () => {
  it('no permite confundir silencio con falta de entrega o un plazo todavía vigente', () => {
    for (const evidencia of [
      {},
      { constancia: '2027-01-10' },
      { constancia: '2027-01-10', plazo: '2027-01-19' },
      { constancia: '2027-01-21', plazo: '2027-01-15' },
    ]) {
      expect(
        seguimientoSchema.safeParse({
          ...registro,
          avances: [{ ...avance, pedido: { ...pedido, ...evidencia } }],
        }).success,
      ).toBe(false);
    }
    expect(
      seguimientoSchema.safeParse({
        ...registro,
        avances: [
          { ...avance, pedido: { ...pedido, constancia: '2027-01-10', plazo: '2027-01-18' } },
        ],
      }).success,
    ).toBe(true);
  });
  it('rechaza datos extra, controles retroactivos e informes duplicados', () => {
    expect(
      seguimientoSchema.safeParse({ ...registro, avances: [{ ...avance, contacto: 'privado' }] })
        .success,
    ).toBe(false);
    expect(seguimientoSchema.safeParse({ ...registro, avances: [avance, avance] }).success).toBe(
      false,
    );
    expect(
      seguimientoSchema.safeParse({ ...registro, proximo: '2027-01-01', avances: [avance] })
        .success,
    ).toBe(false);
  });
});
