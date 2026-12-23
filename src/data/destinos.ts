// ATENÇÃO: preços, durações e textos de exemplo, trocar pelos dados reais da agência
export const destinos = [
    { local: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70, dias: 1, tipo: "cidade", descricao: "Passeio pelo parque mais conhecido da capital paulista." },
    { local: "Cataratas do Iguaçu", cidade: "Foz do Iguaçu", uf: "PR", preco: 220, dias: 4, tipo: "natureza", descricao: "Um dos cenários naturais mais famosos do Brasil." },
    { local: "Pão de Açúcar", cidade: "Rio de Janeiro", uf: "RJ", preco: 190, dias: 3, tipo: "cidade", descricao: "Vista da Baía de Guanabara a bordo do bondinho." },
    { local: "Praia de Copacabana", cidade: "Rio de Janeiro", uf: "RJ", preco: 90, dias: 3, tipo: "praia", descricao: "Sol, mar e o calçadão mais famoso do país." },
    { local: "Lençóis Maranhenses", cidade: "Barreirinhas", uf: "MA", preco: 250, dias: 5, tipo: "natureza", descricao: "Dunas brancas e lagoas de água doce." },
    { local: "Jericoacoara", cidade: "Jijoca de Jericoacoara", uf: "CE", preco: 180, dias: 5, tipo: "praia", descricao: "Vila de ruas de areia, lagoas e pôr do sol." },
    { local: "Pantanal", cidade: "Corumbá", uf: "MS", preco: 350, dias: 4, tipo: "natureza", descricao: "Observação de animais na maior planície alagável do mundo." },
    { local: "Pelourinho", cidade: "Salvador", uf: "BA", preco: 110, dias: 4, tipo: "cidade", descricao: "Casarões coloridos, música e culinária baiana." },
    { local: "Fernando de Noronha", cidade: "Fernando de Noronha", uf: "PE", preco: 400, dias: 5, tipo: "praia", descricao: "Arquipélago de águas claras e vida marinha." },
    { local: "Porto de Galinhas", cidade: "Ipojuca", uf: "PE", preco: 160, dias: 5, tipo: "praia", descricao: "Piscinas naturais e passeios de jangada." },
];

export type Destino = (typeof destinos)[number];

export const formatarPreco = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
