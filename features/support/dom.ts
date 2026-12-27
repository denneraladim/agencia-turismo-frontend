import { JSDOM } from 'jsdom';
import * as React from 'react';

// Navegador de teste. Precisa existir antes de o React e a Testing Library serem carregados.
export const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });

const globais = globalThis as unknown as Record<string, unknown>;
const doNavegador = [
  'window', 'document', 'navigator', 'history', 'location', 'Node', 'Element', 'HTMLElement',
  'HTMLInputElement', 'HTMLSelectElement', 'HTMLTextAreaElement', 'Event', 'CustomEvent',
  'MutationObserver', 'FileList', 'getComputedStyle',
];
for (const nome of doNavegador) {
  Object.defineProperty(globalThis, nome, {
    value: (dom.window as unknown as Record<string, unknown>)[nome],
    configurable: true,
    writable: true,
  });
}

// O tsx compila o JSX de src/ no modo clássico, que espera `React` global.
globais.React = React;
// Como no site publicado: sem a recuperação de senha, que só existe em desenvolvimento.
globais.__VITE_ENV__ = { DEV: false };
