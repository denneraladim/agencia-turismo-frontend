// Faz nos testes o que o Vite faz no site:
// 1) arquivos .scss: cada classe CSS vira o próprio nome;
// 2) imagens importadas viram o caminho do arquivo;
// 3) `import.meta.env` vira `globalThis.__VITE_ENV__`.
export async function load(url, context, nextLoad) {
  if (url.endsWith('.scss')) {
    return {
      format: 'module',
      shortCircuit: true,
      source: 'export default new Proxy({}, { get: (_, nome) => String(nome) });',
    };
  }
  if (/\.(jpe?g|png|gif|svg|webp)$/.test(url)) {
    return { format: 'module', shortCircuit: true, source: `export default ${JSON.stringify(url)};` };
  }
  const resultado = await nextLoad(url, context);
  if (url.includes('/src/') && resultado.source) {
    resultado.source = String(resultado.source).replaceAll('import.meta.env', 'globalThis.__VITE_ENV__');
  }
  return resultado;
}
