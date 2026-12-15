import { CONTRATO_SENAL } from '@v2/shared';

export interface EntradaIdeal {
  idLocal: string;
  /** Lo que ven los demás: hasta `LARGO_LINEA` letras. Es el texto del aporte. */
  linea: string;
  /** La elección de quién puede leerlo: `true` es «que cualquiera lo pueda leer y citar». */
  cedeLicencia: boolean;
  /** La clave del tema que la persona confirmó, o `null` si lo dejó abierto. */
  tema: string | null;
  /** La provincia elegida; `null` es «Prefiero no decirlo». */
  provinciaId: number | null;
  cuentaEsperada: number | null;
  /** La campaña en la que entra; `null` publica sin campaña. */
  destino: { id: string; revision: number; edicion?: number } | null;
}

/** La única frase autorizada es la de la vista previa, también si queda reservada. */
export function armarAporteIdeal(e: EntradaIdeal) {
  const linea = e.linea.trim();
  const tema = e.tema?.trim() ?? '';
  return {
    senal: {
      contrato: CONTRATO_SENAL,
      idLocal: e.idLocal,
      tipo: 'sueño',
      texto: linea,
      cedeLicencia: e.cedeLicencia,
      sinTema: !tema,
      casa: 'sinRespuesta',
      tema: tema || null,
      ...(e.provinciaId !== null ? { provinceId: e.provinciaId } : {}),
    },
    cuentaEsperada: e.cuentaEsperada,
    campanaId: e.destino?.id ?? null,
    edicion: e.destino?.edicion ?? e.destino?.revision ?? null,
    fragmentos: [],
    interpretacionConfirmada: true,
    aceptaPublicar: true,
  };
}
