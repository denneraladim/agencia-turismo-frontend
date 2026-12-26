import { act, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { simularApi } from '../../data/destinos.fixture';
import Destinos from './index';

describe('Destinos', () => {
  beforeEach(simularApi);
  afterEach(() => vi.unstubAllGlobals());

  it('mostra nome do local, cidade e preço em cada card ativo', async () => {
    render(<Destinos />, { wrapper: MemoryRouter });

    expect(await screen.findAllByRole('listitem')).toHaveLength(4);
    expect(screen.queryByText('Destino desativado')).not.toBeInTheDocument();

    const card = screen.getByRole('heading', { name: 'Parque Ibirapuera' }).closest('li')!;
    expect(within(card).getByText('São Paulo - SP')).toBeInTheDocument();
    expect(within(card).getByText(/R\$\s70,00/)).toBeInTheDocument();
  });

  it('avisa que o servidor está acordando e tenta de novo', async () => {
    vi.useFakeTimers();
    const respostaNormal = globalThis.fetch;
    const busca = vi.fn(respostaNormal).mockRejectedValueOnce(new TypeError('sem conexão'));
    vi.stubGlobal('fetch', busca);
    render(<Destinos />, { wrapper: MemoryRouter });

    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(screen.getByRole('status')).toHaveTextContent('Acordando o servidor');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(busca).toHaveBeenCalledTimes(2);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    vi.useRealTimers();
  });
});
