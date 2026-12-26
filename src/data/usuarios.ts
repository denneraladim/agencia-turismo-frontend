import { ROLE_LABEL, Role } from "../types/roles";

export type Funcao = keyof typeof Role;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    funcao: Funcao;
    // conta de demonstração no site publicado: só visualiza os usuários
    somenteLeitura?: boolean;
}

// como o usuário chega da API
export interface UsuarioApi {
    id: number;
    nome: string;
    email: string;
    role: Role;
    somenteLeitura?: boolean;
}

export const paraUsuario = ({ id, nome, email, role, somenteLeitura }: UsuarioApi): Usuario => ({
    id,
    nome,
    email,
    funcao: ROLE_LABEL[role] as Funcao,
    somenteLeitura,
});
