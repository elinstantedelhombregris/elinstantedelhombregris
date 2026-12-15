import { useQuery } from '@tanstack/react-query';

import { api } from '~/lib/api';

export interface EstadoPiloto {
  pausa: boolean;
  /** Los ejemplos se mantienen en la pestaña y no se envían a la API. */
  demo?: boolean;
  hayTarjetas: boolean;
}

export function useEstadoPiloto(enabled = true) {
  return useQuery({
    queryKey: ['piloto', 'estado'],
    enabled,
    queryFn: () => api.get<EstadoPiloto>('/api/v1/pila/estado'),
    retry: false,
    staleTime: 0,
  });
}
