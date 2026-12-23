# Agencia Turismo React

Aplicação front-end de uma agência de turismo fictícia, desenvolvida com React e TypeScript, com foco em componentização, responsividade, testes e acessibilidade básica.

🔗 Projeto online: https://agencia-turismo-react.vercel.app/

> Projeto de demonstração: a agência, os preços e os contatos são fictícios, e o formulário de orçamento não envia os dados para nenhum servidor.

## Funcionalidades

- **Home**: apresentação da agência
- **Sobre**: informações sobre a agência
- **Destinos**: cards em ordem alfabética, com foto ou ilustração e preço
- **Detalhes do destino**: o que está e o que não está incluso no pacote
- **Orçamento**: formulário com nome, telefone e destino, seguido de uma mensagem de confirmação em modal. Pelo botão "Pedir orçamento" do card, o destino já vem selecionado
- **Contatos**: telefone e e-mail fictícios
- **Privacidade**: política de privacidade
- **Página 404** para endereços inexistentes
- Menu fixo no topo, com destaque da página atual e versão recolhível no celular
- Ano do rodapé atualizado automaticamente

## Tecnologias

- React 19
- TypeScript
- Vite 7
- React Router DOM 7
- Sass (CSS Modules)
- Vitest e React Testing Library

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) 20.19+ ou 22.12+.

```bash
git clone https://github.com/denneraladim/agencia-turismo-frontend.git
cd agencia-turismo-frontend
npm install
npm run dev
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com ESLint |
| `npm run test` | Roda os testes em modo de observação |
| `npx vitest run` | Roda os testes uma única vez |

## Estrutura do projeto

```text
src/
├── Components/   componentes reutilizáveis (Header, Footer, Container, Banner, CardPacote, FeedbackModal)
├── Pages/        uma pasta por página, mais o PageBase (layout comum)
├── data/         destinos, fotos e dados da agência
├── styles/       estilos globais, cores, breakpoints e mixins Sass
├── routes.tsx    rotas da aplicação
└── main.tsx      ponto de entrada
```

## Testes

Os testes cobrem o comportamento de:

- **Container**, **Header** e **Footer**
- **Destinos**, **Detalhes do destino** e **Orçamento**

## Acessibilidade básica

- HTML semântico (`header`, `nav`, `main`, `footer`, `address`)
- Hierarquia de títulos
- Seções associadas aos títulos com `aria-labelledby`
- Links de contato com `tel:` e `mailto:`
- Texto alternativo nas imagens

## Responsividade

O layout usa media queries, por meio de mixins Sass, para se adaptar a celulares e telas maiores.
