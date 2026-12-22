// ATENÇÃO: preços de exemplo, trocar pelos valores reais da agência
export const destinos = [
    { local: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70 },
    { local: "Cataratas do Iguaçu", cidade: "Foz do Iguaçu", uf: "PR", preco: 220 },
    { local: "Pão de Açúcar", cidade: "Rio de Janeiro", uf: "RJ", preco: 190 },
    { local: "Praia de Copacabana", cidade: "Rio de Janeiro", uf: "RJ", preco: 90 },
    { local: "Lençóis Maranhenses", cidade: "Barreirinhas", uf: "MA", preco: 250 },
    { local: "Jericoacoara", cidade: "Jijoca de Jericoacoara", uf: "CE", preco: 180 },
    { local: "Pantanal", cidade: "Corumbá", uf: "MS", preco: 350 },
    { local: "Pelourinho", cidade: "Salvador", uf: "BA", preco: 110 },
    { local: "Fernando de Noronha", cidade: "Fernando de Noronha", uf: "PE", preco: 400 },
    { local: "Porto de Galinhas", cidade: "Ipojuca", uf: "PE", preco: 160 },
];

export const formatarPreco = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
