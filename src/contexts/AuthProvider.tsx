import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./auth";
import { paraUsuario, type Usuario, type UsuarioApi } from "../data/usuarios";
import { api, CHAVE_TOKEN, SESSAO_EXPIRADA } from "../services/api";

const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    // só o token fica guardado; ele some ao fechar a aba
    const [carregando, setCarregando] = useState(() => sessionStorage.getItem(CHAVE_TOKEN) !== null);

    const sair = useCallback(() => {
        sessionStorage.removeItem(CHAVE_TOKEN);
        setUsuario(null);
    }, []);

    useEffect(() => {
        window.addEventListener(SESSAO_EXPIRADA, sair);
        return () => window.removeEventListener(SESSAO_EXPIRADA, sair);
    }, [sair]);

    // ao recarregar a página, busca de novo quem está logado
    useEffect(() => {
        if (!sessionStorage.getItem(CHAVE_TOKEN)) return;
        api<UsuarioApi>("/usuarios/me")
            .then((dados) => setUsuario(paraUsuario(dados)))
            .catch(() => sessionStorage.removeItem(CHAVE_TOKEN))
            .finally(() => setCarregando(false));
    }, []);

    const abrirSessao = async (caminho: string, corpo?: unknown) => {
        const { token, user } = await api<{ token: string; user: UsuarioApi }>(caminho, "POST", corpo);
        sessionStorage.setItem(CHAVE_TOKEN, token);
        setUsuario(paraUsuario(user));
    };

    const entrar = (email: string, senha: string) => abrirSessao("/login", { email, senha });
    const entrarDemo = () => abrirSessao("/login/demo");

    return (
        <AuthContext.Provider value={{ usuario, carregando, entrar, entrarDemo, sair }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
