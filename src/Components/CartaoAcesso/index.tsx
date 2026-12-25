import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../img/logo.svg";
import styles from "./CartaoAcesso.module.scss";

// cartão das telas de entrar e cadastrar
const CartaoAcesso = ({ titulo, children }: { titulo: string; children: ReactNode }) => {
    const navegar = useNavigate();
    // "default" = a página foi aberta direto, então não há para onde voltar
    const { key } = useLocation();
    const voltar = () => (key === "default" ? navegar("/") : navegar(-1));

    return (
        <main className={styles.fundo}>
            <div className={styles.cartao}>
                <div className={styles.topo}>
                    <Link to="/" className={styles.logo}>
                        <img src={Logo} alt="Ir para o início da Agência Travel" />
                    </Link>
                    <button type="button" className={styles.voltar} onClick={voltar}>← Voltar</button>
                </div>
                <h1>{titulo}</h1>
                {children}
            </div>
        </main>
    );
};

export default CartaoAcesso;
