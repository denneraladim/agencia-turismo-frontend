import type { Step } from "react-joyride";

export const gerenciarDestinosTour: Step[] = [
    { target: '[data-tour="destinos-novo"]', title: "Novo destino", content: "Abre o formulário de cadastro. No site de demonstração, os dados são conferidos, mas nada é gravado." },
    { target: '[data-tour="destinos-tabela"] tbody tr:first-child', title: "Destino", content: "Confira a cidade, o preço, a duração e se o destino está visível no site." },
    { target: '[data-tour="destinos-tabela"] tbody tr:first-child td:last-child', title: "Ações", content: "Use Editar para alterar os dados. O botão Excluir aparece apenas quando a gravação está liberada." },
];
