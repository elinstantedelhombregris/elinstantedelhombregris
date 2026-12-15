import { useQuery } from '@tanstack/react-query';

import { api } from '~/lib/api';

export interface EstadoPiloto {
  pausa: boolean;
  hayTarjetas: boolean;
}

export function useEstadoPiloto() {
  return useQuery({
    queryKey: ['piloto', 'estado'],
    queryFn: () => api.get<EstadoPiloto>('/api/v1/pila/estado'),
    retry: false,
    staleTime: 0,
  });
}
