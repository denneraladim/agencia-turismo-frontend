import { createContext, useContext } from "react";
import type { Usuario } from "../data/usuarios";

interface AuthContextValue {
    usuario: Usuario | null;
    // true enquanto a API confere o token salvo
    carregando: boolean;
    // lança um erro, com a mensagem da API, quando não consegue entrar
    entrar: (email: string, senha: string) => Promise<void>;
    sair: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
    usuario: null,
    carregando: false,
    entrar: async () => {},
    sair: () => {},
});

export const useAuth = () => useContext(AuthContext);
