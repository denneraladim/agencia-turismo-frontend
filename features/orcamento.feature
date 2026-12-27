# language: pt
Funcionalidade: Pedido de orçamento
  Qualquer visitante pode pedir um orçamento, sem login.

  Cenário: Enviar um pedido
    Quando abro a página "/reserva"
    E preencho "Nome" com "Cliente Teste"
    E preencho "Telefone" com "31900000000"
    E preencho "Destino" com "Gramado"
    E clico em "Pedir orçamento"
    Então vejo o texto "Pedido recebido! Este é um site de demonstração, então ninguém entrará em contato."
    E a API recebe "POST /pedidos" com "telefone" igual a "(31) 90000-0000"

  Cenário: Formulário vazio não é enviado
    Quando abro a página "/reserva"
    E clico em "Pedir orçamento"
    Então vejo o texto "O nome é obrigatório."
    E vejo o texto "Selecione o destino."
    E nada é enviado para a API
