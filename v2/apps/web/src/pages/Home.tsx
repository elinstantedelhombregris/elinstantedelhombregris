import { SLUG_CAMPANA_NACIONAL } from '@v2/shared';

import { CtaBand } from './Home/sections/CtaBand';
import { EntradaIdeal } from './Home/sections/EntradaIdeal';
import { HeroBasta } from './Home/sections/HeroBasta';
import { HombreGrisBand } from './Home/sections/HombreGrisBand';
import { PlanesTeaser } from './Home/sections/PlanesTeaser';
import { VocesTicker } from './Home/sections/VocesTicker';

import { useEstadoPiloto } from '~/lib/queries/estado-piloto';
import { useCampana } from '~/lib/queries/participacion';
import { useTituloDePagina } from '~/lib/titulo-de-pagina';

/**
 * Landing «Papel y Tinta» — port del diseño BASTA v2
 * (docs/specs/2026-07-21-landing-papel-y-tinta.md). El chrome papel
 * (header/footer/grano/velo) lo pone RootLayout.
 */
export function Home() {
  useTituloDePagina('Inicio');
  const campana = useCampana(SLUG_CAMPANA_NACIONAL);
  const estado = useEstadoPiloto();
  return (
    <main>
      <HeroBasta
        campana={campana.data}
        estado={estado.data}
        sinConexion={campana.isError || estado.isError}
      />
      <VocesTicker />
      <EntradaIdeal />
      <HombreGrisBand />
      <PlanesTeaser />
      <CtaBand />
    </main>
  );
}

export default Home;
