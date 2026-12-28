import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Reserva from './index';
import { simularApi } from '../../data/destinos.fixture';

describe('Reserva', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('pede nome, telefone e destino e envia o pedido para a API e confirma em um modal', async () => {
    simularApi();

    render(
      <MemoryRouter initialEntries={['/reserva?destino=Gramado']}>
        <Reserva />
      </MemoryRouter>
    );

    expect(screen.getAllByRole('textbox')).toHaveLength(2);
    await screen.findByRole('option', { name: 'Gramado' });
    // a opção aparece antes de ser marcada, então espera a marcação
    await waitFor(() => expect(screen.getByLabelText('Destino')).toHaveValue('Gramado'));

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Cliente Teste' } });
    fireEvent.change(screen.getByLabelText('Telefone'), { target: { value: '(31) 90000-0000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Pedir orçamento' }));

    const modal = await screen.findByRole('dialog', { name: 'Obrigado, Cliente Teste!' });
    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/pedidos$/),
      expect.objectContaining({ body: JSON.stringify({ nome: 'Cliente Teste', telefone: '(31) 90000-0000', destino: 'Gramado' }) }),
    );
    expect(modal).toHaveTextContent('Pedido recebido! Este é um site de demonstração, então ninguém entrará em contato.');

    fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
