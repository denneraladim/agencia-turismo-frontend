import '../support/dom.ts';
import { After, Before, Given, Then, When, setDefaultTimeout } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { api, Funcao } from '../support/api.ts';

const { createElement } = await import('react');
const { cleanup, fireEvent, render, screen, within } = await import('@testing-library/react');
const { default: App } = await import('../../src/App.tsx');
const { default: AuthProvider } = await import('../../src/contexts/AuthProvider.tsx');

setDefaultTimeout(15_000);

Before(() => api.reiniciar());
After(() => cleanup());

// Dentro do modal aberto, quando houver um; senão, na página toda.
const area = () => {
  const [modal] = screen.queryAllByRole('dialog');
  return modal ? within(modal) : screen;
};

Given('que ninguém entrou no site', () => {
  api.sessao = null;
});

Given('que entrei como {string}', (funcao: keyof typeof Funcao) => {
  api.entrar(funcao);
});

When('abro a página {string}', (caminho: string) => {
  window.history.pushState({}, '', caminho);
  render(createElement(AuthProvider, null, createElement(App)));
});

When('preencho {string} com {string}', async (rotulo: string, valor: string) => {
  const campo = await screen.findByLabelText(rotulo, { selector: 'input, select, textarea' });
  // no select, o valor só pode ser escolhido depois que a opção chega da API
  if (campo.tagName === 'SELECT') await screen.findByRole('option', { name: valor });
  fireEvent.change(campo, { target: { value: valor } });
});

When('clico em {string}', async (nome: string) => {
  await screen.findAllByRole('button', { name: nome });
  fireEvent.click(area().getByRole('button', { name: nome }));
});

Then('vejo o texto {string}', async (texto: string) => {
  await screen.findByText(texto);
});

Then('estou na página {string}', async (caminho: string) => {
  await screen.findByRole('heading', { level: 1 });
  assert.equal(window.location.pathname, caminho);
});

Then('o menu mostra o link {string}', async (nome: string) => {
  await screen.findByRole('link', { name: nome });
});

Then('nada é enviado para a API', () => {
  assert.deepEqual(api.envios, []);
});

Then('a API recebe {string} com {string} igual a {string}', (rota: string, campo: string, valor: string) => {
  const envio = api.envios.find((e) => e.rota === rota);
  assert.ok(envio, `A API não recebeu ${rota}`);
  assert.equal(String(envio.corpo?.[campo]), valor);
});

Given('que o site roda no computador, com os destinos editáveis', () => {
  api.editavel = true;
});
