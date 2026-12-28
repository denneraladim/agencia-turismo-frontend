import { ROLE_LABEL, Role } from "../types/roles";

export type Funcao = keyof typeof Role;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    funcao: Funcao;
    protegido?: boolean;
}

export interface UsuarioApi {
    id: number;
    nome: string;
    email: string;
    role: Role;
    protegido?: boolean;
}

export const paraUsuario = ({ id, nome, email, role, protegido }: UsuarioApi): Usuario => ({
    id,
    nome,
    email,
    funcao: ROLE_LABEL[role] as Funcao,
    protegido,
});
