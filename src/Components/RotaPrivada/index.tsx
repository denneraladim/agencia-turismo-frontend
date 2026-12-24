import type { ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/auth";
import styles from "./RotaPrivada.module.scss";

const RotaPrivada = ({ children }: { children: ReactNode }) => {
    const { usuario } = useAuth();

    if (!usuario) return <Navigate to="/login" replace />;

    // como no Ananias: só o Admin gerencia usuários
    if (usuario.funcao !== "Admin") {
        return (
            <section className={styles.negado}>
                <h1>Acesso negado</h1>
                <p>Você não tem permissão para acessar esta página.</p>
                <Link to="/">Voltar para a página inicial</Link>
            </section>
        );
    }

    return <>{children}</>;
};

export default RotaPrivada;
