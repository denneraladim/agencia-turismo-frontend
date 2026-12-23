// ATENÇÃO: preços, durações e textos de exemplo, trocar pelos dados reais da agência
const lista = [
    { local: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70, dias: 1, tipo: "cidade", descricao: "Passeio pelo parque mais conhecido da capital paulista." },
    { local: "Cataratas do Iguaçu", cidade: "Foz do Iguaçu", uf: "PR", preco: 220, dias: 4, tipo: "natureza", descricao: "Um dos cenários naturais mais famosos do Brasil." },
    { local: "Pão de Açúcar", cidade: "Rio de Janeiro", uf: "RJ", preco: 190, dias: 3, tipo: "cidade", descricao: "Vista da Baía de Guanabara a bordo do bondinho." },
    { local: "Praia de Copacabana", cidade: "Rio de Janeiro", uf: "RJ", preco: 90, dias: 3, tipo: "praia", descricao: "Sol, mar e o calçadão mais famoso do país." },
    { local: "Lençóis Maranhenses", cidade: "Barreirinhas", uf: "MA", preco: 250, dias: 5, tipo: "natureza", descricao: "Dunas brancas e lagoas de água doce." },
    { local: "Jericoacoara", cidade: "Jijoca de Jericoacoara", uf: "CE", preco: 180, dias: 5, tipo: "praia", descricao: "Vila de ruas de areia, lagoas e pôr do sol." },
    { local: "Pantanal", cidade: "Corumbá", uf: "MS", preco: 350, dias: 4, tipo: "natureza", descricao: "Observação de animais na maior planície alagável do mundo." },
    { local: "Gramado", cidade: "Gramado", uf: "RS", preco: 110, dias: 4, tipo: "serra", descricao: "Arquitetura europeia, chocolate e clima de serra." },
    { local: "Ouro Preto", cidade: "Ouro Preto", uf: "MG", preco: 140, dias: 3, tipo: "historica", descricao: "Centro histórico barroco, Patrimônio Mundial da UNESCO." },
    { local: "Tiradentes", cidade: "Tiradentes", uf: "MG", preco: 130, dias: 3, tipo: "historica", descricao: "Cidade histórica charmosa, com boa gastronomia e a Serra de São José." },
    { local: "Capitólio", cidade: "Capitólio", uf: "MG", preco: 170, dias: 3, tipo: "canion", descricao: "Cânions, cachoeiras e passeios de lancha no Lago de Furnas." },
    { local: "Inhotim", cidade: "Brumadinho", uf: "MG", preco: 150, dias: 2, tipo: "inhotim", descricao: "Museu de arte contemporânea a céu aberto, com jardim botânico." },
    { local: "Zoológico de BH", cidade: "Belo Horizonte", uf: "MG", preco: 60, dias: 1, tipo: "zoologico", descricao: "Animais e jardins na região da Pampulha." },
    { local: "Parque Municipal", cidade: "Belo Horizonte", uf: "MG", preco: 50, dias: 1, tipo: "parque", descricao: "Área verde com lago no centro da capital mineira." },
    { local: "Cabo Frio", cidade: "Cabo Frio", uf: "RJ", preco: 160, dias: 3, tipo: "praia", descricao: "Praias de areia branca, mar azul e o Forte São Mateus." },
    { local: "Fernando de Noronha", cidade: "Fernando de Noronha", uf: "PE", preco: 400, dias: 5, tipo: "praia", descricao: "Arquipélago de águas claras e vida marinha." },
];

// Ordem de exibição: alfabética pelo nome do local
export const destinos = [...lista].sort((a, b) => a.local.localeCompare(b.local, "pt-BR"));

export type Destino = (typeof destinos)[number];

export const formatarPreco = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
