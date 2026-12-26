import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { simularApi } from '../../data/destinos.fixture';
import DetalhesDestino from './index';

// espera a API responder
const abrir = async (caminho: string) => {
  render(
    <MemoryRouter initialEntries={[caminho]}>
      <Routes>
        <Route path="/destinos/:slug" element={<DetalhesDestino />} />
      </Routes>
    </MemoryRouter>
  );
  await screen.findByRole('heading', { level: 1 });
};

describe('DetalhesDestino', () => {
  beforeEach(simularApi);
  afterEach(() => vi.unstubAllGlobals());

  it('mostra o destino e o que está incluso', async () => {
    await abrir('/destinos/capitolio');

    expect(screen.getByRole('heading', { level: 1, name: 'Capitólio' })).toBeInTheDocument();
    expect(screen.getByText('Hotel por 2 noites')).toBeInTheDocument();
    expect(screen.getByText('Passeio de lancha pelos cânions')).toBeInTheDocument();
  });

  it('tem um botão para voltar à página de destinos', async () => {
    await abrir('/destinos/capitolio');

    expect(screen.getByRole('link', { name: /Voltar aos destinos/ })).toHaveAttribute('href', '/destinos');
  });

  it('inclui almoço e jantar só nos pacotes a partir de 4 dias', async () => {
    await abrir('/destinos/pantanal');

    const [inclusos] = screen.getAllByRole('list');
    expect(inclusos).toHaveTextContent('Almoço e jantar');
  });

  it('não inclui hospedagem em passeio de um dia', async () => {
    await abrir('/destinos/parque-ibirapuera');

    expect(screen.queryByText(/Hotel/)).not.toBeInTheDocument();
  });
});
