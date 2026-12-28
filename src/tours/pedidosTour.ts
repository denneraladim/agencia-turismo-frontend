import type { Step } from "react-joyride";

export const pedidosTour: Step[] = [
    { target: '[data-tour="pedidos-filtro"]', title: "Situação", content: "Filtre entre todos os pedidos, só os novos ou só os atendidos." },
    { target: '[data-tour="pedidos-lista"] tbody tr:first-child', title: "Pedido", content: "Cada pedido mostra a data, o nome, o telefone, o destino escolhido e a situação." },
    { target: '[data-tour="pedidos-lista"] tbody tr:first-child td:last-child', title: "Ações", content: "Marque o pedido como atendido depois do contato. O botão Excluir aparece apenas nos pedidos que podem ser removidos." },
];
