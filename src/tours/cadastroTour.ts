import type { Step } from "react-joyride";

export const cadastroTour: Step[] = [
    { target: '[data-tour="cadastro-nome"]', title: "Nome completo", content: "Informe nome e sobrenome. Use dados inventados." },
    { target: '[data-tour="cadastro-email"]', title: "E-mail", content: "Este e-mail será o seu login." },
    { target: '[data-tour="cadastro-confirmarEmail"]', title: "Confirme o e-mail", content: "Repita o mesmo e-mail." },
    { target: '[data-tour="cadastro-senha"]', title: "Senha", content: "Use pelo menos 8 caracteres e nunca uma senha real." },
    { target: '[data-tour="cadastro-confirmarSenha"]', title: "Confirmar senha", content: "Repita a senha." },
    { target: '[data-tour="cadastro-enviar"]', title: "Registrar", content: "Cria a conta de Atendente e já entra no sistema." },
];
