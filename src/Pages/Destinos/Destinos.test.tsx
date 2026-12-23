import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Destinos from './index';

describe('Destinos', () => {
  it('mostra nome do local, cidade e preço em cada card', () => {
    render(<Destinos />, { wrapper: MemoryRouter });

    expect(screen.getAllByRole('listitem')).toHaveLength(16);

    const card = screen.getByRole('heading', { name: 'Parque Ibirapuera' }).closest('li')!;
    expect(within(card).getByText('São Paulo - SP')).toBeInTheDocument();
    expect(within(card).getByText(/R\$\s70,00/)).toBeInTheDocument();
  });
});
