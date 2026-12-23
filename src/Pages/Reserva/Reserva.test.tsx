import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Reserva from './index';

describe('Reserva', () => {
  it('pede nome, telefone e destino e confirma o pedido em um modal', () => {
    render(
      <MemoryRouter initialEntries={['/reserva?destino=Pelourinho']}>
        <Reserva />
      </MemoryRouter>
    );

    expect(screen.getAllByRole('textbox')).toHaveLength(2);
    expect(screen.getByLabelText('Destino')).toHaveValue('Pelourinho');

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Cliente Teste' } });
    fireEvent.change(screen.getByLabelText('Telefone'), { target: { value: '(31) 90000-0000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Pedir orçamento' }));

    const modal = screen.getByRole('dialog', { name: 'Obrigado, Cliente Teste!' });
    expect(modal).toHaveTextContent('A agência de turismo entrará em contato.');

    fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
