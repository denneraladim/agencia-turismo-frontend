import { createContext, useContext } from "react";
import type { Usuario } from "../data/usuarios";

interface AuthContextValue {
    usuario: Usuario | null;
    // devolve false quando o e-mail ou a senha não conferem
    entrar: (email: string, senha: string) => boolean;
    sair: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
    usuario: null,
    entrar: () => false,
    sair: () => {},
});

export const useAuth = () => useContext(AuthContext);
