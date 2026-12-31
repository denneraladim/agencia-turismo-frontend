
# Agencia Turismo React

Aplicação front-end de uma agência de turismo fictícia, desenvolvida com React e TypeScript, com foco em componentização, responsividade, testes e acessibilidade básica.

🔗 Projeto online: https://agencia-turismo-frontend.vercel.app/

> Projeto de demonstração: a agência, os preços e os contatos são fictícios. Use dados inventados nos formulários.

> ⏳ A API roda no plano gratuito do Render e dorme quando fica sem uso. Enquanto ela acorda, as páginas de Destinos, Detalhes do destino e Orçamento mostram "Acordando o servidor, aguarde..." e tentam de novo sozinhas. O login e o cadastro mostram o mesmo aviso e enviam os dados assim que o servidor responde. O envio do pedido de orçamento não repete sozinho: se aparecer um erro de conexão, aguarde um pouco e clique de novo.

📘 Manual do usuário: [Markdown](docs/manual-do-usuario.md) · [PDF](public/manual-do-usuario.pdf). Ao alterar o Markdown, gere o PDF de novo.

## Tecnologias

Cada item leva à documentação oficial.

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite 7](https://vite.dev/)
- [React Router DOM 7](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/) com [Yup](https://github.com/jquense/yup) (formulários e validação)
- [React Joyride](https://react-joyride.com/) (tour guiado)
- [Sass](https://sass-lang.com/documentation/) (CSS Modules)
- [Vitest](https://vitest.dev/) e [React Testing Library](https://testing-library.com/docs/)
- [Cucumber](https://cucumber.io/docs/) (cenários de teste em português)
- [ESLint](https://eslint.org/docs/latest/)

## Funcionalidades

- **Home**: apresentação da agência, com botão para a página Sobre
- **Sobre**: informações sobre a agência
- **Destinos**: cards vindos do banco de dados pela API (16 no início), em ordem alfabética, com foto, cidade, duração, preço e os botões "Saiba mais" e "Pedir orçamento"
- **Detalhes do destino**: descrição, o que está e o que não está incluso no pacote e botão para voltar aos destinos
- **Orçamento**: formulário com nome, telefone e destino, enviado para a API e seguido de uma mensagem de confirmação em modal. Pelo botão "Pedir orçamento" do card, o destino já vem selecionado
- **Contatos**: horário de atendimento, telefone e e-mail fictícios
- **Privacidade**: explica o que é feito com os dados do orçamento e do cadastro
- **Login**: feito pela [agencia-turismo-api](https://github.com/denneraladim/agencia-turismo-api), com botão para mostrar a senha e, abaixo do "Entrar", os botões "Entrar como Admin (demonstração)" (conheça o sistema completo) e "Criar conta" (acesso de Atendente). Depois de 5 senhas erradas em 15 minutos, o login com senha fica bloqueado até o prazo acabar; o acesso de demonstração continua funcionando
- **Cadastro**: aberto a qualquer visitante, que entra como Atendente. Esse perfil não vê Pedidos nem Usuários; além das páginas públicas, só troca a própria senha
- **Pedidos**: lista dos pedidos de orçamento recebidos, só para o Admin, com filtro por situação e botão "Marcar como atendido". Rodando no computador, o Admin também pode excluir, com confirmação
- **Gerenciar destinos**: área do Admin para ver os destinos e, rodando no computador, cadastrar, editar, ocultar e excluir. No site publicado, o formulário de cadastro e edição é uma simulação (valida os dados, mas não grava) e não há exclusão, porque qualquer visitante entra como Admin
- **Usuários**: área restrita para cadastrar (com senha inicial), editar e excluir usuários pela API
- **Esqueceu a senha?**: funciona só rodando no computador. O projeto não envia e-mail, então o link para criar a nova senha aparece no terminal da API (em um site real, iria por e-mail). No site publicado, essa opção fica escondida
- **Alterar senha**: o usuário logado troca a própria senha e entra novamente
- Todos os campos de senha têm o botão de mostrar e ocultar
- **Validação dos formulários**: a mensagem aparece embaixo de cada campo. O telefone do orçamento tem máscara e exige DDD; no cadastro e em Usuários, o nome precisa ter sobrenome
- **Rotas protegidas**: Usuários, Pedidos e Gerenciar destinos são só para o perfil Admin, Alterar senha exige login; quem não tem permissão vê a tela "Acesso Negado"
- **Tour guiado**: botão que mostra o passo a passo no Login, Cadastro, Destinos, Orçamento, Pedidos, Gerenciar destinos e Usuários, e também dentro dos formulários de destino e de usuário. Só começa quando a pessoa clica
- **Página 404** para endereços inexistentes
- Menu lateral com ícones: no computador fica recolhido e se expande pelo botão ☰ ou ao clicar em um ícone (o primeiro clique abre o menu, o seguinte vai para a página); no celular abre pelo botão flutuante. Mostra "Entrar" ou "Sair" conforme o login, "Pedidos", "Gerenciar destinos" e "Usuários" apenas para o Admin
- Ano do rodapé atualizado automaticamente

## Rotas

| Endereço | Página | Acesso |
| --- | --- | --- |
| `/` | Home | Público |
| `/sobre` | Sobre | Público |
| `/privacidade` | Privacidade | Público |
| `/login` | Login | Público |
| `/cadastro` | Cadastro | Público |
| `/recuperar-senha` | Pedir o link de nova senha | Público |
| `/redefinir-senha` | Criar a nova senha | Público |
| `/destinos` | Destinos | Público |
| `/destinos/:slug` | Detalhes do destino (ex.: `/destinos/ouro-preto`) | Público |
| `/reserva` | Orçamento | Público |
| `/contatos` | Contatos | Público |
| `/pedidos` | Pedidos recebidos | Admin |
| `/gerenciar-destinos` | Gerenciar destinos | Admin |
| `/usuarios` | Usuários | Admin |
| `/senha` | Alterar senha | Admin e Atendente |
| endereço inexistente | Página 404 | Público |

Sem login, as páginas restritas levam para `/login`. A regra fica em [src/Routes/PrivateRoutes.tsx](src/Routes/PrivateRoutes.tsx), os perfis em [src/types/roles.ts](src/types/roles.ts) e a lista de rotas em [src/routes.tsx](src/routes.tsx). O login, os usuários e os pedidos são conferidos pela API; o bloqueio das páginas no navegador é apenas visual.

## Pacotes

Regras aplicadas na página de detalhes (valores de exemplo):

- Todos incluem transporte de ida e volta, passeios, guia de turismo e seguro viagem
- Pacotes com mais de 1 dia incluem hotel e café da manhã
- Pacotes a partir de 4 dias incluem também almoço e jantar
- Ingressos e taxas não citados e despesas pessoais não estão inclusos

## Pedidos de orçamento

- O formulário envia nome, telefone e destino para a API, sem exigir login, com limite de 5 envios a cada 15 minutos
- Só o Admin vê a lista e marca os pedidos como atendidos
- No site publicado, a lista mostra só os 4 últimos dígitos do telefone; rodando no computador, mostra o número completo
- Ficam guardados os 50 pedidos mais recentes, no banco de dados PostgreSQL ([Neon](https://neon.com/)) usado pela API
- A lista começa vazia e mostra só os pedidos enviados pelo site
- O Admin pode excluir pedidos, mas só rodando no computador; no site publicado o botão não aparece

## Acesso de demonstração

O acesso "Entrar como Admin (demonstração)" é proposital: permite avaliar a área administrativa (usuários, pedidos e destinos) sem pedir senha. A conta é o único Admin inicial, não tem senha no código do site, é protegida contra alteração e, no site publicado, vê os e-mails dos outros usuários escondidos e não edita nem exclui as contas criadas por visitantes em "Criar conta". Os detalhes e limites estão no [README da API](https://github.com/denneraladim/agencia-turismo-api#acesso-de-demonstra%C3%A7%C3%A3o-proposital). Em um sistema real esse acesso não existiria.

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) 20.19+ ou 22.12+.

```bash
git clone https://github.com/denneraladim/agencia-turismo-frontend.git
cd agencia-turismo-frontend
npm install
npm run dev
```

Para ver os destinos, entrar no sistema e enviar pedidos, a [agencia-turismo-api](https://github.com/denneraladim/agencia-turismo-api) precisa estar rodando. O site chama a API em `/api`, e o Vite repassa para `http://localhost:3001`; para usar outro endereço, defina `VITE_API_URL` no arquivo `.env`.

O login fica em um cookie `httpOnly` criado pela API: o JavaScript do site não lê o token.

## Hospedagem

- **Site:** [Vercel](https://vercel.com/docs), que publica automaticamente a cada push no `main`. O [vercel.json](vercel.json) faz as páginas internas abrirem direto pelo endereço
- **API:** [Render](https://render.com/docs), no plano gratuito
- O [vercel.json](vercel.json) também repassa `/api` para a API no Render, para o cookie do login valer no próprio endereço do site. Nesse repasse ele envia a variável `ORIGIN_SECRET` da Vercel, com o mesmo valor configurado no Render
- Quando uma mudança envolve os dois projetos, publique a API antes do site

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com ESLint |
| `npm run test` | Roda os testes em modo de observação (o mesmo que `npm run test:watch`) |
| `npx vitest run` | Roda os testes unitários uma única vez |
| `npm run test:cucumber` | Roda os cenários do Cucumber |

## Estrutura do projeto

```text
src/
├── Components/   componentes reutilizáveis (Header, Footer, Container, Banner, CartaoAcesso, CardPacote, FeedbackModal, CampoSenha, ErroCampo, TourGuiado)
│   └── img/      logo e fotos dos destinos
├── Pages/        uma pasta por página, mais o PageBase (layout comum)
│   └── img/      ilustrações das páginas Home e Sobre
├── Routes/       PrivateRoutes, que protege as páginas restritas
├── types/        perfis de acesso (roles.ts) e regras de validação dos formulários (Yup)
├── utils/        máscara de telefone
├── data/         formato dos destinos e busca na API (useDestinos), fotos, usuários, pedidos e dados da agência
├── contexts/     sessão do usuário logado
├── tours/        textos dos passos de cada tour guiado
├── services/     comunicação com a API
├── styles/       estilos globais, cores, breakpoints e mixins Sass
├── App.tsx       componente raiz
├── routes.tsx    rotas públicas e privadas
├── main.tsx      ponto de entrada
└── setupTests.ts configuração dos testes
```

## Como adicionar um destino

Os destinos vêm da tabela `destinos` do banco, pela [agencia-turismo-api](https://github.com/denneraladim/agencia-turismo-api#destinos).

1. Rodando no computador, entre como Admin e use **Gerenciar destinos** > **+ Novo Destino** (ou `POST /destinos` na API)
2. Coloque a foto em `src/Components/img/`
3. Importe a foto em [src/data/fotos.ts](src/data/fotos.ts), usando como chave o mesmo nome do destino

O card, a página de detalhes e a opção no formulário de orçamento são criados automaticamente. Sem foto, o destino aparece só com o texto.

## Testes unitários

Feitos com [Vitest](https://vitest.dev/) e [React Testing Library](https://testing-library.com/docs/): são 37 testes em 13 arquivos `.test.tsx` e `.test.ts`, cada um na pasta do que testa. Eles simulam a API, então não precisam dela ligada.

```bash
npx vitest run
```

Eles cobrem o comportamento de:

- **Container**, **Header** (incluindo o menu), **Footer** e o **campo de senha** (mostrar e ocultar)
- **Destinos**, **Detalhes do destino**, **Orçamento** e **Pedidos**
- **Validação** dos formulários de orçamento e de usuário
- **Login**, incluindo o botão de demonstração, o link de redefinição de senha e o redirecionamento para o login quando se abre a página de usuários sem estar logado
- **Usuários**: contas protegidas não mostram os botões de editar e excluir
- **Gerenciar destinos**: cadastro, validação e a simulação do site publicado
- **Chamadas à API**: limite de tempo e o aviso quando o servidor demora demais

Estes testes são só do site. A [API](https://github.com/denneraladim/agencia-turismo-api) tem os próprios testes, das regras de contas.

## Testes com Cucumber

Os cenários são escritos em português, na pasta [features/](features/), e abrem o site inteiro com a API simulada. São 8 cenários, só dos fluxos principais (o Cucumber pede Node.js 22 ou mais novo):

- **Acesso**: sem login vai para o login, Atendente não entra na área do Admin, entrada de demonstração e senha errada
- **Orçamento**: envio do pedido e formulário vazio
- **Gerenciar destinos**: simulação no site publicado e cadastro rodando no computador

```bash
npm run test:cucumber
```

## Acessibilidade básica

- HTML semântico (`header`, `nav`, `main`, `footer`, `address`)
- Hierarquia de títulos
- Seções associadas aos títulos com `aria-labelledby`
- Links de contato com `tel:` e `mailto:`
- Texto alternativo nas imagens informativas (as fotos dos destinos são decorativas)
- Texto oculto que identifica o destino em cada botão "Saiba mais"
- Botão do menu com `aria-label` e `aria-expanded`
- Modal de confirmação com `role="dialog"`, que fecha com a tecla Esc

## Responsividade

O layout usa media queries, por meio de mixins Sass, para se adaptar a celulares e telas maiores.
