

import type { ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/auth";
import { Role } from "../types/roles";
import styles from "./PrivateRoutes.module.scss";

interface PrivateRouteProps {
    children: ReactNode;
    allowedRoles?: Role[];
}

const PrivateRoutes = ({ children, allowedRoles }: PrivateRouteProps) => {
    const { usuario, carregando } = useAuth();

    if (carregando) return <p role="status">Carregando...</p>;

    if (!usuario) return <Navigate to="/login" replace />;

    if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(Role[usuario.funcao])) {
        return (
            <section className={styles.deniedContainer}>
                <div className={styles.deniedCard}>
                    <h2>Acesso Negado</h2>
                    <p>Você não tem permissão para acessar esta página.</p>
                    <Link to="/" className={styles.btnVoltar}>Voltar para a Página Inicial</Link>
                </div>
            </section>
        );
    }

    return <>{children}</>;
};

export default PrivateRoutes;
