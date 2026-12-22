import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Reserva from './index';

describe('Reserva', () => {
  it('monta o resumo do pedido sem opção de e-mail', () => {
    render(<Reserva />, { wrapper: MemoryRouter });

    const preencher = (rotulo: string, value: string) =>
      fireEvent.change(screen.getByLabelText(rotulo), { target: { value } });

    preencher('Nome', 'Cliente Teste');
    preencher('Telefone', '(31) 90000-0000');
    preencher('Destino', 'Pelourinho');
    preencher('Data da viagem', '2099-03-05');
    preencher('Número de pessoas', '2');
    fireEvent.click(screen.getByRole('button', { name: 'Revisar pedido' }));

    expect(screen.getByText('Data: 05/03/2099')).toBeInTheDocument();
    expect(screen.getByText(/Total estimado: R\$\s220,00/)).toBeInTheDocument();
    expect(screen.queryByText(/a agência não recebeu/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Enviar pedido' }));

    expect(screen.getByText(/a agência não recebeu este pedido/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contatos' })).toHaveAttribute('href', '/contatos');
    expect(screen.queryByText(/e-mail/i)).not.toBeInTheDocument();
  });
});
