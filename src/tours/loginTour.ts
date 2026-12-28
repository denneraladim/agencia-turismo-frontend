import type { Step } from "react-joyride";

export const loginTour: Step[] = [
    { target: '[data-tour="login-email"]', title: "E-mail", content: "Digite o e-mail cadastrado na sua conta." },
    { target: '[data-tour="login-senha"]', title: "Senha", content: "Informe a sua senha de acesso." },
    { target: '[data-tour="login-entrar"]', title: "Entrar", content: "Clique para acessar o sistema com o seu e-mail e senha." },
    { target: '[data-tour="login-demo"]', title: "Admin de demonstração", content: "Sem cadastro: entre como Admin para conhecer os pedidos, os destinos e os usuários." },
    { target: '[data-tour="login-conta"]', title: "Criar conta", content: "Cria um acesso de Atendente." },
];
