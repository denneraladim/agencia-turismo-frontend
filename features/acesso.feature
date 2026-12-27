# language: pt
Funcionalidade: Acesso às páginas
  Gerenciar destinos, Pedidos e Usuários são só para o Admin.

  Cenário: Sem login, a página restrita leva para o login
    Dado que ninguém entrou no site
    Quando abro a página "/usuarios"
    Então estou na página "/login"

  Cenário: Atendente não acessa a área do Admin
    Dado que entrei como "Atendente"
    Quando abro a página "/gerenciar-destinos"
    Então vejo o texto "Acesso Negado"

  Cenário: Entrar como Admin de demonstração
    Dado que ninguém entrou no site
    Quando abro a página "/login"
    E clico em "Entrar como Admin (demonstração)"
    Então o menu mostra o link "Gerenciar destinos"

  Cenário: Senha errada mostra o erro da API
    Dado que ninguém entrou no site
    Quando abro a página "/login"
    E preencho "E-mail" com "pessoa@exemplo.com"
    E preencho "Senha" com "senha-errada"
    E clico em "Entrar"
    Então vejo o texto "E-mail ou senha inválidos."
