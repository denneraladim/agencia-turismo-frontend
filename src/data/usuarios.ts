import type { Role } from "../types/roles";

export type Funcao = keyof typeof Role;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    funcao: Funcao;
}

// Acesso de demonstração: o site é fictício e não tem servidor.
// A mesma senha vale para todos os usuários cadastrados; o e-mail abaixo é o do Admin.
// Não use este modelo em um sistema real, onde a senha é conferida no back-end.
export const acessoDemo = { email: "admin@agencia.exemplo", senha: "demo123" };

export const usuariosIniciais: Usuario[] = [
    { id: 1, nome: "Administrador Demo", email: acessoDemo.email, funcao: "Admin" },
    { id: 2, nome: "Ana Souza", email: "ana.souza@agencia.exemplo", funcao: "Atendente" },
    { id: 3, nome: "Bruno Lima", email: "bruno.lima@agencia.exemplo", funcao: "Atendente" },
];

// a lista fica só nesta aba do navegador
export const CHAVE_USUARIOS = "agencia:usuarios";

export const carregarUsuarios = (): Usuario[] => {
    try {
        const salvo = sessionStorage.getItem(CHAVE_USUARIOS);
        return salvo ? JSON.parse(salvo) : usuariosIniciais;
    } catch {
        return usuariosIniciais;
    }
};
