import type { Step } from "react-joyride";

export const formularioUsuarioTour: Step[] = [
    { target: '[data-tour="usuario-nome"]', title: "Nome completo", content: "Informe nome e sobrenome da pessoa." },
    { target: '[data-tour="usuario-email"]', title: "E-mail", content: "Será o login da pessoa." },
    { target: '[data-tour="usuario-senha"]', title: "Senha inicial", content: "Passe a senha à pessoa, pois nenhum e-mail é enviado." },
    { target: '[data-tour="usuario-funcao"]', title: "Função", content: "Atendente ou Admin. No site publicado, não é possível criar outro Admin." },
    { target: '[data-tour="usuario-salvar"]', title: "Salvar", content: "Grava os dados do usuário." },
];
