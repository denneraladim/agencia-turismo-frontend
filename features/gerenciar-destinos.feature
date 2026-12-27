# language: pt
Funcionalidade: Gerenciar destinos
  No site publicado o formulário é uma simulação, porque qualquer visitante entra como Admin.

  Contexto:
    Dado que entrei como "Admin"

  Cenário: No site publicado, editar não grava
    Quando abro a página "/gerenciar-destinos"
    E clico em "Editar"
    E preencho "Preço em reais" com "999"
    E clico em "Salvar"
    Então vejo o texto "Simulação concluída!"
    E nada é enviado para a API

  Cenário: No computador, o destino novo é gravado
    Dado que o site roda no computador, com os destinos editáveis
    Quando abro a página "/gerenciar-destinos"
    E clico em "+ Novo Destino"
    E preencho "Nome do destino" com "Paraty"
    E preencho "Cidade" com "Paraty"
    E preencho "Estado (sigla)" com "rj"
    E preencho "Preço em reais" com "900"
    E preencho "Duração em dias" com "3"
    E clico em "Salvar"
    Então vejo o texto "Destino Paraty cadastrado com sucesso!"
    E a API recebe "POST /destinos" com "uf" igual a "RJ"
