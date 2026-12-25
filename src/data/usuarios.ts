import { ROLE_LABEL, Role } from "../types/roles";

export type Funcao = keyof typeof Role;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    funcao: Funcao;
}

// como o usuário chega da API
export interface UsuarioApi {
    id: number;
    nome: string;
    email: string;
    role: Role;
}

export const paraUsuario = ({ id, nome, email, role }: UsuarioApi): Usuario => ({
    id,
    nome,
    email,
    funcao: ROLE_LABEL[role] as Funcao,
});
