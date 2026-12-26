// Os destinos vêm da API (tabela destinos); aqui ficam o formato e as regras
export interface Destino {
    local: string;
    cidade: string;
    uf: string;
    preco: number;
    dias: number;
    descricao: string;
    passeios: string[];
}

// como o destino chega da API
export interface DestinoApi extends Omit<Destino, "local" | "descricao"> {
    id: number;
    nome: string;
    descricao?: string;
    ativo: boolean;
}

// só os ativos, em ordem alfabética pelo nome do local
export const prepararDestinos = (lista: DestinoApi[]): Destino[] =>
    lista
        .filter(({ ativo }) => ativo)
        .map(({ nome, cidade, uf, preco, dias, descricao = "", passeios }) =>
            ({ local: nome, cidade, uf, preco, dias, descricao, passeios }))
        .sort((a, b) => a.local.localeCompare(b.local, "pt-BR"));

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
