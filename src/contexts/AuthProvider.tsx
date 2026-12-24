import { useState, type ReactNode } from "react";
import { AuthContext } from "./auth";
import { acessoDemo, carregarUsuarios } from "../data/usuarios";

// guarda só o id de quem entrou; some ao fechar a aba
const CHAVE = "agencia:sessao";

const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [id, setId] = useState(() => Number(sessionStorage.getItem(CHAVE)));
    const usuario = carregarUsuarios().find((u) => u.id === id) ?? null;

    const entrar = (email: string, senha: string) => {
        const encontrado = carregarUsuarios().find((u) => u.email === email.trim().toLowerCase());
        if (!encontrado || senha !== acessoDemo.senha) return false;
        sessionStorage.setItem(CHAVE, String(encontrado.id));
        setId(encontrado.id);
        return true;
    };

    const sair = () => {
        sessionStorage.removeItem(CHAVE);
        setId(0);
    };

    return (
        <AuthContext.Provider value={{ usuario, entrar, sair }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
