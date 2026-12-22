import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Reserva from './index';

describe('Reserva', () => {
  it('monta o resumo e o link de e-mail do pedido', () => {
    render(<Reserva />);

    const preencher = (rotulo: string, value: string) =>
      fireEvent.change(screen.getByLabelText(rotulo), { target: { value } });

    preencher('Nome', 'Cliente Teste');
    preencher('E-mail', 'cliente@example.com');
    preencher('Telefone', '(31) 90000-0000');
    preencher('Destino', 'Pelourinho');
    preencher('Data da viagem', '2099-03-05');
    preencher('Número de pessoas', '2');
    fireEvent.click(screen.getByRole('button', { name: 'Revisar pedido' }));

    expect(screen.getByText('Data: 05/03/2099')).toBeInTheDocument();
    expect(screen.getByText(/Total estimado: R\$\s220,00/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Enviar por e-mail' }).getAttribute('href'))
      .toMatch(/^mailto:agenciatravel@gmail\.com\?subject=/);
  });
});
