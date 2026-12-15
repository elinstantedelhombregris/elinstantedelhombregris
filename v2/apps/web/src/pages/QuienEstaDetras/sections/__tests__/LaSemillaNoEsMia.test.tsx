import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CITA_LA_IDEA, FACULTADES } from '../../quien-data';
import { LaSemillaNoEsMia } from '../LaSemillaNoEsMia';

describe('LaSemillaNoEsMia', () => {
  it('cita textualmente el compromiso que ya estaba en /la-idea', () => {
    render(<LaSemillaNoEsMia />);

    expect(screen.getByText(CITA_LA_IDEA.texto)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /La idea — Capítulo III/ })).toHaveAttribute(
      'href',
      '/la-idea',
    );
  });

  it('distingue las facultades del equipo de los compromisos pendientes', () => {
    render(<LaSemillaNoEsMia />);

    expect(FACULTADES).toHaveLength(5);
    for (const item of FACULTADES) {
      expect(screen.getByText(item.sello)).toBeInTheDocument();
      expect(screen.getByText(item.cuerpo)).toBeInTheDocument();
    }
  });
});
