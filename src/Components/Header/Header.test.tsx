
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Header from './index';

describe('Header', () => {
  it('renderiza a logo', () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
    const logo = screen.getByAltText(/logo/i);
    expect(logo).toBeInTheDocument();
  });

  it('leva para a Home ao clicar na logo', () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    expect(screen.getByRole('link', { name: /logo/i })).toHaveAttribute('href', '/');
  });

  it('renderiza os links de navegação', () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Sobre')).toBeInTheDocument();
    expect(screen.getByText('Destinos')).toBeInTheDocument();
    expect(screen.getByText('Orçamento')).toBeInTheDocument();
    expect(screen.getByText('Contatos')).toBeInTheDocument();
    expect(screen.getByText('Privacidade')).toBeInTheDocument();
  });

  it('abre o menu no primeiro clique em um ícone e navega no segundo', () => {
    window.history.pushState({}, '', '/');
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
    const menu = screen.getByRole('button', { name: 'Menu' });
    const sobre = screen.getByRole('link', { name: 'Sobre' });

    fireEvent.click(sobre);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    expect(window.location.pathname).toBe('/');

    fireEvent.click(sobre);
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    expect(window.location.pathname).toBe('/sobre');
  });
});
