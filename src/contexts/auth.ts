import { createContext, useContext } from "react";
import type { Usuario } from "../data/usuarios";

interface AuthContextValue {
    usuario: Usuario | null;
    carregando: boolean;
    entrar: (email: string, senha: string) => Promise<void>;
    entrarDemo: () => Promise<void>;
    sair: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
    usuario: null,
    carregando: false,
    entrar: async () => {},
    entrarDemo: async () => {},
    sair: () => {},
});

export const useAuth = () => useContext(AuthContext);
