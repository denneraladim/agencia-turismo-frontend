import type { Step } from "react-joyride";

export const reservaTour: Step[] = [
    { target: '[data-tour="reserva-nome"]', title: "Nome", content: "Digite o seu nome. Este é um site de demonstração, então use dados inventados." },
    { target: '[data-tour="reserva-telefone"]', title: "Telefone", content: "Digite o DDD e o número. A formatação é automática." },
    { target: '[data-tour="reserva-destino"]', title: "Destino", content: "Escolha para onde você quer viajar." },
    { target: '[data-tour="reserva-enviar"]', title: "Pedir orçamento", content: "Envia o pedido, que passa a aparecer na tela Pedidos do Admin." },
];
