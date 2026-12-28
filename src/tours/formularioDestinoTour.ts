import type { Step } from "react-joyride";

export const formularioDestinoTour: Step[] = [
    { target: '[data-tour="destino-nome"]', title: "Nome do destino", content: "É o nome que aparece no card." },
    { target: '[data-tour="destino-cidade"]', title: "Cidade", content: "Cidade onde fica o destino." },
    { target: '[data-tour="destino-uf"]', title: "Estado", content: "Sigla do estado, com duas letras." },
    { target: '[data-tour="destino-preco"]', title: "Preço", content: "Preço inicial do pacote, em reais." },
    { target: '[data-tour="destino-dias"]', title: "Duração", content: "Quantidade de dias. Ela define o que está incluso no pacote." },
    { target: '[data-tour="destino-descricao"]', title: "Descrição", content: "Texto mostrado nos detalhes do destino." },
    { target: '[data-tour="destino-passeios"]', title: "Passeios", content: "Escreva um passeio por linha." },
    { target: '[data-tour="destino-ativo"]', title: "Mostrar no site", content: "Desmarque para esconder o destino dos visitantes." },
    { target: '[data-tour="destino-salvar"]', title: "Salvar", content: "Confere os dados e grava. No site de demonstração, nada é gravado." },
];
