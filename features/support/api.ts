// API simulada: responde ao `fetch` do site sem rede e registra o que recebeu.
export const Funcao = { Admin: 1, Atendente: 2 } as const;

const conta = (nome: string, role: number) => ({ id: role, nome, email: `${role}@agencia.exemplo`, role });

const gramado = {
  id: 1, nome: 'Gramado', cidade: 'Gramado', uf: 'RS', preco: 110, dias: 4,
  descricao: 'Serra Gaúcha', passeios: ['Lago Negro'], ativo: true,
};

export const api = {
  sessao: null as ReturnType<typeof conta> | null,
  // falso = site publicado, onde os destinos não podem ser alterados
  editavel: false,
  envios: [] as { rota: string; corpo: Record<string, unknown> | undefined }[],

  reiniciar() {
    this.sessao = null;
    this.editavel = false;
    this.envios = [];
    globalThis.fetch = responder;
  },

  entrar(funcao: keyof typeof Funcao) {
    this.sessao = conta(`Pessoa ${funcao}`, Funcao[funcao]);
  },
};

const json = (dados: unknown, status = 200) => new Response(JSON.stringify(dados), { status });

const responder: typeof fetch = async (endereco, opcoes) => {
  const metodo = opcoes?.method ?? 'GET';
  const rota = `${metodo} ${String(endereco).replace(/^\/api/, '')}`;
  const corpo = opcoes?.body ? JSON.parse(String(opcoes.body)) : undefined;
  if (metodo !== 'GET') api.envios.push({ rota, corpo });

  switch (rota) {
    case 'GET /usuarios/me':
      return api.sessao ? json(api.sessao) : json({}, 401);
    case 'GET /health':
      return json({});
    case 'GET /destinos':
      return json([gramado]);
    case 'GET /destinos/permissoes':
      return json({ editavel: api.editavel });
    case 'POST /login':
      return json({ error: 'E-mail ou senha inválidos.' }, 401);
    case 'POST /login/demo':
      api.entrar('Admin');
      return json({ user: api.sessao });
    case 'POST /pedidos':
      return json(corpo, 201);
    case 'POST /destinos':
      return json({ ...corpo, id: 2 }, 201);
    default:
      return json({ error: `Rota não simulada: ${rota}` }, 404);
  }
};
