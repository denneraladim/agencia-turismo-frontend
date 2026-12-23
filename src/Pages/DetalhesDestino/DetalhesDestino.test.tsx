import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import DetalhesDestino from './index';

const abrir = (caminho: string) =>
  render(
    <MemoryRouter initialEntries={[caminho]}>
      <Routes>
        <Route path="/destinos/:slug" element={<DetalhesDestino />} />
      </Routes>
    </MemoryRouter>
  );

describe('DetalhesDestino', () => {
  it('mostra o destino e o que está incluso', () => {
    abrir('/destinos/capitolio');

    expect(screen.getByRole('heading', { level: 1, name: 'Capitólio' })).toBeInTheDocument();
    expect(screen.getByText('Hotel por 2 noites')).toBeInTheDocument();
    expect(screen.getByText('Passeio de lancha pelos cânions')).toBeInTheDocument();
  });

  it('tem um botão para voltar à página de destinos', () => {
    abrir('/destinos/capitolio');

    expect(screen.getByRole('link', { name: /Voltar aos destinos/ })).toHaveAttribute('href', '/destinos');
  });

  it('inclui almoço e jantar só nos pacotes a partir de 4 dias', () => {
    abrir('/destinos/pantanal');

    const [inclusos] = screen.getAllByRole('list');
    expect(inclusos).toHaveTextContent('Almoço e jantar');
  });

  it('não inclui hospedagem em passeio de um dia', () => {
    abrir('/destinos/parque-ibirapuera');

    expect(screen.queryByText(/Hotel/)).not.toBeInTheDocument();
  });
});
