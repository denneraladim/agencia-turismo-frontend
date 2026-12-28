import type { Step } from "react-joyride";

export const usuariosTour: Step[] = [
    { target: '[data-tour="usuarios-novo"]', title: "Novo usuário", content: "Cadastre uma pessoa e escolha a função dela: Admin ou Atendente." },
    { target: '[data-tour="usuarios-lista"] tbody tr:first-child', title: "Usuário", content: "Cada linha mostra o nome, o e-mail e a função." },
    { target: '[data-tour="usuarios-lista"] tbody tr:first-child td:last-child', title: "Ações", content: "Edite ou exclua o acesso. Contas marcadas como Protegido não podem ser alteradas." },
];
