import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./auth";
import { paraUsuario, type Usuario, type UsuarioApi } from "../data/usuarios";
import { api, SESSAO_EXPIRADA } from "../services/api";

const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [carregando, setCarregando] = useState(true);

    const esquecer = useCallback(() => setUsuario(null), []);

    const sair = useCallback(() => {
        esquecer();
        api("/logout", "POST").catch(() => {});
    }, [esquecer]);

    useEffect(() => {
        window.addEventListener(SESSAO_EXPIRADA, esquecer);
        return () => window.removeEventListener(SESSAO_EXPIRADA, esquecer);
    }, [esquecer]);

    useEffect(() => {
        api<UsuarioApi>("/usuarios/me")
            .then((dados) => setUsuario(paraUsuario(dados)))
            .catch(() => {})
            .finally(() => setCarregando(false));
    }, []);

    const abrirSessao = async (caminho: string, corpo?: unknown) => {
        const { user } = await api<{ user: UsuarioApi }>(caminho, "POST", corpo);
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
