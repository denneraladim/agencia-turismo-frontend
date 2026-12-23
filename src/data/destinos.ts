// ATENÇÃO: preços, durações e textos de exemplo, trocar pelos dados reais da agência
const lista = [
    { local: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70, dias: 1, tipo: "cidade", descricao: "Passeio pelo parque mais conhecido da capital paulista.", passeios: ["Caminhada guiada pelo parque", "Visita ao lago e à área dos museus"] },
    { local: "Cataratas do Iguaçu", cidade: "Foz do Iguaçu", uf: "PR", preco: 220, dias: 4, tipo: "natureza", descricao: "Um dos cenários naturais mais famosos do Brasil.", passeios: ["Trilha das Cataratas no Parque Nacional", "Visita ao Parque das Aves"] },
    { local: "Pão de Açúcar", cidade: "Rio de Janeiro", uf: "RJ", preco: 190, dias: 3, tipo: "cidade", descricao: "Vista da Baía de Guanabara a bordo do bondinho.", passeios: ["Passeio de bondinho", "Visita à Praia Vermelha"] },
    { local: "Praia de Copacabana", cidade: "Rio de Janeiro", uf: "RJ", preco: 90, dias: 3, tipo: "praia", descricao: "Sol, mar e o calçadão mais famoso do país.", passeios: ["Caminhada pelo calçadão", "Visita ao Forte de Copacabana"] },
    { local: "Lençóis Maranhenses", cidade: "Barreirinhas", uf: "MA", preco: 250, dias: 5, tipo: "natureza", descricao: "Dunas brancas e lagoas de água doce.", passeios: ["Passeio de 4x4 pelas dunas e lagoas", "Passeio de barco pelo Rio Preguiças"] },
    { local: "Jericoacoara", cidade: "Jijoca de Jericoacoara", uf: "CE", preco: 180, dias: 5, tipo: "praia", descricao: "Vila de ruas de areia, lagoas e pôr do sol.", passeios: ["Passeio de buggy pelas lagoas", "Pôr do sol na Duna"] },
    { local: "Pantanal", cidade: "Corumbá", uf: "MS", preco: 350, dias: 4, tipo: "natureza", descricao: "Observação de animais na maior planície alagável do mundo.", passeios: ["Safári fotográfico", "Passeio de barco pelo Rio Paraguai"] },
    { local: "Gramado", cidade: "Gramado", uf: "RS", preco: 110, dias: 4, tipo: "serra", descricao: "Arquitetura europeia, chocolate e clima de serra.", passeios: ["Passeio pelo centro e Lago Negro", "Visita a fábrica de chocolate"] },
    { local: "Ouro Preto", cidade: "Ouro Preto", uf: "MG", preco: 140, dias: 3, tipo: "historica", descricao: "Centro histórico barroco, Patrimônio Mundial da UNESCO.", passeios: ["Caminhada pelo centro histórico", "Visita a igrejas e a uma mina antiga"] },
    { local: "Tiradentes", cidade: "Tiradentes", uf: "MG", preco: 130, dias: 3, tipo: "historica", descricao: "Cidade histórica charmosa, com boa gastronomia e a Serra de São José.", passeios: ["Caminhada pelo centro histórico", "Passeio de maria-fumaça até São João del-Rei"] },
    { local: "Capitólio", cidade: "Capitólio", uf: "MG", preco: 170, dias: 3, tipo: "canion", descricao: "Cânions, cachoeiras e passeios de lancha no Lago de Furnas.", passeios: ["Passeio de lancha pelos cânions", "Visita a cachoeiras e mirantes"] },
    { local: "Inhotim", cidade: "Brumadinho", uf: "MG", preco: 150, dias: 2, tipo: "inhotim", descricao: "Museu de arte contemporânea a céu aberto, com jardim botânico.", passeios: ["Visita às galerias de arte", "Passeio pelo jardim botânico"] },
    { local: "Zoológico de BH", cidade: "Belo Horizonte", uf: "MG", preco: 60, dias: 1, tipo: "zoologico", descricao: "Animais e jardins na região da Pampulha.", passeios: ["Visita aos recintos dos animais", "Passeio pelos jardins"] },
    { local: "Parque Municipal", cidade: "Belo Horizonte", uf: "MG", preco: 50, dias: 1, tipo: "parque", descricao: "Área verde com lago no centro da capital mineira.", passeios: ["Caminhada guiada pelo parque", "Passeio de barco no lago"] },
    { local: "Cabo Frio", cidade: "Cabo Frio", uf: "RJ", preco: 160, dias: 3, tipo: "praia", descricao: "Praias de areia branca, mar azul e o Forte São Mateus.", passeios: ["Visita à Praia do Forte", "Visita ao Forte São Mateus"] },
    { local: "Fernando de Noronha", cidade: "Fernando de Noronha", uf: "PE", preco: 400, dias: 5, tipo: "praia", descricao: "Arquipélago de águas claras e vida marinha.", passeios: ["Passeio de barco pela costa", "Mergulho com máscara e snorkel"] },
];

// Ordem de exibição: alfabética pelo nome do local
export const destinos = [...lista].sort((a, b) => a.local.localeCompare(b.local, "pt-BR"));

export type Destino = (typeof destinos)[number];

export const formatarPreco = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const slugDestino = (local: string) =>
    local.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const formatarDuracao = (dias: number) =>
    dias === 1 ? "1 dia" : `${dias} dias e ${dias - 1} ${dias === 2 ? "noite" : "noites"}`;

// Pacotes a partir de 4 dias incluem almoço e jantar
const temRefeicoes = ({ dias }: Destino) => dias >= 4;

// Itens de exemplo do pacote; passeios de um dia não têm hotel
export const itensInclusos = (destino: Destino) => {
    const { dias, passeios } = destino;

    return [
        "Transporte de ida e volta",
        ...(dias > 1 ? [`Hotel por ${dias - 1} ${dias === 2 ? "noite" : "noites"}`, "Café da manhã"] : []),
        ...(temRefeicoes(destino) ? ["Almoço e jantar"] : []),
        ...passeios,
        "Guia de turismo",
        "Seguro viagem",
    ];
};

export const itensNaoInclusos = (destino: Destino) => [
    ...(temRefeicoes(destino) ? [] : ["Almoço e jantar"]),
    "Ingressos e taxas não citados",
    "Despesas pessoais",
];
