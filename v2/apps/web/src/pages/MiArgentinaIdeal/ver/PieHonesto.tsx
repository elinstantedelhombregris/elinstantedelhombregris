import { REGLAS_DE_VISION } from '@v2/civic-core';

export function PieHonesto() {
  const r = REGLAS_DE_VISION;
  return (
    <footer className="border-tinta flex flex-col gap-3 border-t-2 pt-4">
      <p className="font-semibold">Compartir un deseo no significa apoyar una solución.</p>
      <p className="text-tinta-75 text-[15px]">
        Elegir una alternativa, autorizar un pedido ante una institución y asumir una tarea
        requieren decisiones separadas. Nadie firma por vos.
      </p>
      <details>
        <summary className="font-space min-h-11 cursor-pointer text-sm font-bold">
          Cómo se cuenta
        </summary>
        <div className="text-tinta-75 flex flex-col gap-3 text-sm leading-relaxed">
          <p>
            Método del piloto · versión {r.VERSION}. Contamos los navegadores que aportaron a la
            edición o respondieron una tarjeta, incluso con un pase. Un mismo navegador puede opinar
            sobre muchas ideas.
          </p>
          <p>
            Para comparar entre regiones pedimos {r.MINIMO_OPINIONES} opiniones y al menos dos
            regiones con cinco cada una. Si no dijiste tu provincia, tu opinión suma al total.
            Entregar una tanda al navegador no acredita que hayas leído o respondido cada idea.
          </p>
          <p>
            Señalamos diferencias cuando el apoyo va del {r.DIVIDE_DESDE * 100} al{' '}
            {r.DIVIDE_HASTA * 100} por ciento o hay una distancia de al menos{' '}
            {r.DIVIDE_DISTANCIA * 100} puntos entre regiones con base suficiente. En este último
            caso, el apoyo debe quedar por debajo del {r.ACUERDO_QUE_UNE * 100} por ciento en el
            total o en alguna de esas regiones. Protegemos los grupos chicos y los totales que
            permitirían deducirlos.
          </p>
          <p>
            Las opiniones fuera de Mirar pueden venir de un enlace compartido o de la página del
            aporte. El origen es aproximado. Una idea ya repartida en una tanda puede quedar contada
            en Mirar aunque después se responda por enlace.
          </p>
          <p>
            El mapa toma la provincia declarada y distingue NOA, NEA, Cuyo, Centro con La Pampa,
            Buenos Aires con la Ciudad y Patagonia. Una diferencia geográfica no demuestra una
            división política.
          </p>
        </div>
      </details>
    </footer>
  );
}
