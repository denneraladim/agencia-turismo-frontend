# Manual do Usuário — Agência Travel

Site de uma **agência de turismo fictícia**. Nele o visitante conhece os destinos e pede orçamentos, e o Admin acompanha os pedidos e gerencia destinos e usuários.

Endereço: https://agencia-turismo-frontend.vercel.app

> **Atenção:** este é um site de demonstração. A agência não existe, nenhuma viagem é vendida e os preços e contatos são apenas exemplos. Use sempre dados inventados e nunca uma senha real.

## 1. Quem usa o sistema

O sistema tem dois perfis com login, **Admin** e **Atendente**, além do visitante sem conta. O menu mostra apenas as páginas a que cada um tem acesso.

### Admin

Tem acesso a **todas** as páginas:

| Página | Para que serve |
| --- | --- |
| Home | Tela inicial |
| Sobre | Informações sobre a agência |
| Destinos | Pacotes e detalhes de cada um |
| Orçamento | Enviar um pedido de orçamento |
| Contatos | Horário, telefone e e-mail |
| Privacidade | Uso dos dados (LGPD) |
| Pedidos (somente Admin) | Acompanhar os orçamentos recebidos |
| Gerenciar destinos (somente Admin) | Cadastrar e editar destinos |
| Usuários (somente Admin) | Criar, editar e excluir contas |
| Senha | Trocar a própria senha |

### Atendente

É o perfil de quem cria a conta pelo site; o Admin também pode criar contas de Atendente em **Usuários**. Vê as páginas públicas (Home, Sobre, Destinos, Orçamento, Contatos e Privacidade) e a página **Senha**.

### Visitante (sem login)

Vê todas as páginas públicas, pede orçamento e pode criar uma conta.

---

## 2. Primeiro acesso

Abra o endereço em um navegador, no computador ou no celular. Não é preciso instalar nada.

> **Primeira visita:** quando o site fica algum tempo sem uso, o servidor "dorme". Aparece a mensagem **"Acordando o servidor, aguarde..."** e o site tenta de novo sozinho.

---

## 3. Navegando pelo sistema

O menu fica na lateral. No computador ele aparece recolhido, só com os ícones: clique em ☰ ou em um ícone para abrir (o clique seguinte leva à página). No celular, toque no botão flutuante ☰. Para fechar, clique fora do menu, no botão de fechar ou pressione **Esc**.

### 3.1 Tour guiado

Algumas telas e formulários têm um botão que mostra o passo a passo, destacando cada parte. O tour só começa quando você clica nele.

| Tela | Botão | O que o tour mostra |
| --- | --- | --- |
| Entrar | **Como funciona o login** | E-mail, senha, entrar, Admin de demonstração e criar conta |
| Cadastrar (criar conta) | **Como criar a conta** | Cada campo e o botão de registrar |
| Destinos | **Como funciona esta tela** | Os cards dos pacotes |
| Orçamento | **Como pedir um orçamento** | Nome, telefone, destino e envio |
| Pedidos (somente Admin) | **Como funciona esta tela** | Filtro, dados do pedido e ações |
| Gerenciar destinos (somente Admin) | **Como funciona esta tela** | Novo destino, dados e ações |
| Usuários (somente Admin) | **Como funciona esta tela** | Novo usuário, dados e ações |
| Formulário de destino (somente Admin) | **Como preencher** | Cada campo do cadastro ou da edição |
| Formulário de usuário (somente Admin) | **Como preencher** | Cada campo do cadastro ou da edição |

Use **Próximo** e **Anterior** para andar entre os passos e **Concluir** no último. Para sair antes, clique no **X** ou pressione **Esc**. O tour mostra só o que está na tela: sem pedidos na lista, por exemplo, ele explica apenas o filtro.

---

## 4. Conhecer a agência e os destinos

- **Home:** apresentação da agência. O botão **Saiba mais** leva à página Sobre.
- **Destinos:** lista em ordem alfabética, com cidade, duração e preço inicial de cada pacote.
- **Contatos:** horário de atendimento (segunda a sexta, das 09h às 18h), telefone e e-mail, todos fictícios.
- **Privacidade:** explica o que é feito com os dados informados.

### 4.1 Ver os detalhes de um pacote

1. Abra **Destinos**.
2. No card desejado, clique em **Saiba mais**.
3. Leia a descrição e as listas **O que está incluso** e **Não incluso**.
4. Use **Pedir orçamento** para continuar ou **Voltar aos destinos** para ver outros.

Como os pacotes são montados:

- Todos têm transporte de ida e volta, guia de turismo e seguro viagem, além dos passeios listados.
- Com mais de 1 dia, incluem também hotel e café da manhã.
- A partir de 4 dias, incluem almoço e jantar.
- Ingressos e taxas não citados e despesas pessoais nunca estão inclusos.

---

## 5. Pedir um orçamento

Não é preciso ter conta.

1. Abra **Orçamento** no menu, ou clique em **Pedir orçamento** em um destino (assim o destino já vem escolhido).
2. Preencha o **Nome**.
3. Preencha o **Telefone** com DDD. Celular tem 11 dígitos e começa com 9 depois do DDD; telefone fixo tem 10 dígitos.
4. Escolha o **Destino**.
5. Clique em **Pedir orçamento**.

Uma janela confirma o recebimento. Por ser uma demonstração, **ninguém entrará em contato**.

Se aparecer um erro de conexão, aguarde um pouco e clique de novo: o envio do pedido não é repetido automaticamente.

Há um limite de 5 envios a cada 15 minutos.

---

## 6. Conta e acesso

### 6.1 Criar uma conta

A conta criada no site é de **Atendente**.

1. Clique em **Entrar** no menu e depois em **Criar conta**.
2. Informe nome e sobrenome, o e-mail (duas vezes) e a senha (duas vezes). A senha precisa ter pelo menos 8 caracteres.
3. Clique em **Registrar gratuitamente**. Você entra automaticamente.

Há um limite de 5 tentativas de cadastro a cada 15 minutos.

### 6.2 Entrar

1. Clique em **Entrar** no menu.
2. Informe o e-mail e a senha e clique em **Entrar**.

O ícone de olho ao lado do campo mostra ou esconde a senha.

Depois de 5 tentativas erradas em 15 minutos, o login com senha fica bloqueado até o prazo terminar.

### 6.3 Entrar como Admin (demonstração)

Para conhecer o sistema completo sem cadastro, clique em **Entrar como Admin (demonstração)** na tela de login.

### 6.4 Trocar a senha

1. Com a conta aberta, clique em **Senha** no menu.
2. Informe a senha atual, a nova senha e a confirmação.
3. Clique em **Salvar** e entre novamente com a nova senha.

A conta de demonstração não permite trocar a senha.

### 6.5 Esqueci a senha

A recuperação de senha **não está disponível no site publicado**, pois o projeto não envia e-mails. Se precisar, crie outra conta com outro e-mail.

### 6.6 Sair

Clique em **Sair** no menu. Em computadores compartilhados, faça isso ao terminar.

---

## 7. Funções do Admin

As opções desta seção aparecem somente para o perfil Admin.

### 7.1 Pedidos

Mostra os orçamentos recebidos, com data, nome, telefone, destino e situação.

- Use o filtro **Situação** para ver todos, só os novos ou só os atendidos.
- Clique em **Marcar como atendido** depois de tratar um pedido.

No site publicado, o telefone aparece só com os últimos 4 dígitos e não é possível excluir pedidos. O sistema guarda os 50 pedidos mais recentes.

### 7.2 Gerenciar destinos

Lista os destinos com cidade, preço, duração e se aparecem no site. Os botões **+ Novo Destino** e **Editar** abrem o formulário.

> **Atenção:** no site publicado, o formulário é uma simulação: os dados são conferidos, mas nada é gravado, e não há exclusão.

### 7.3 Usuários

Mostra as contas cadastradas.

- **Criar:** clique em **+ Novo Usuário**, informe nome e sobrenome, e-mail, senha inicial e função. Nenhum e-mail é enviado, então passe a senha inicial à pessoa por outro meio.
- **Editar:** clique em **Editar**, altere os dados e salve.
- **Excluir:** clique em **Excluir** e confirme.

Regras no site publicado:

- Contas marcadas como **Protegido** não podem ser alteradas nem excluídas. Isso inclui a conta de demonstração e as criadas pela tela **Criar conta**.
- Não é possível criar outro Admin.
- O e-mail das outras contas aparece parcialmente oculto.
- Há um limite de contas criadas nesta tela. Ao atingi-lo, exclua uma para criar outra.

---

## 8. Privacidade (LGPD)

- Não informe dados reais. Qualquer visitante pode entrar como Admin de demonstração e ver o nome e parte do contato de quem usou o site.
- O site usa um único cookie, para manter o login. Ele é apagado ao sair ou ao fechar o navegador.
- Não há opção para excluir seus dados: os registros antigos são apagados automaticamente conforme chegam novos.

Mais informações na página **Privacidade** do site.

---

## 9. Problemas comuns

| O que aparece | O que fazer |
| --- | --- |
| "Acordando o servidor, aguarde..." | Espere. O site tenta de novo sozinho. |
| "Não foi possível conectar à API" | Verifique sua internet, aguarde um pouco e tente de novo. |
| "O servidor demorou a responder" | Antes de repetir, confira se a ação já foi concluída. |
| "Muitas tentativas" | Aguarde cerca de 15 minutos. |
| "Este e-mail já está em uso" | Entre com essa conta ou use outro e-mail. |
| "Acesso Negado" | Sua conta não tem permissão para essa página. |
| "Página não encontrada" | Confira o endereço ou volte pela opção Home do menu. |
| Voltou a pedir login | A sessão terminou. Entre novamente. |

---

## 10. Glossário

- **Destino:** pacote de viagem mostrado no site.
- **Pedido:** orçamento enviado por um visitante.
- **Admin:** perfil que administra pedidos, destinos e usuários.
- **Atendente:** perfil das contas criadas pelo site, ou pelo Admin, sem acesso às funções de administração.
- **Conta protegida:** conta que não pode ser alterada nem excluída.
