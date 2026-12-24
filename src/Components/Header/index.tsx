
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../img/logo.svg";
import styles from "./Header.module.scss";
import { useAuth } from "../../contexts/auth";

const links = [
    ["Home", "/"],
    ["Sobre", "/sobre"],
    ["Destinos", "/destinos"],
    ["Orçamento", "/reserva"],
    ["Contatos", "/contatos"],
    ["Privacidade", "/privacidade"],
];

const Header = () => {
    const [menuAberto, setMenuAberto] = useState(false);
    const { usuario, sair } = useAuth();

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo} onClick={() => setMenuAberto(false)}>
                <img src={Logo} alt="Logo da Agência Travel" />
            </Link>

            <button
                type="button"
                className={styles.hamburguer}
                aria-label="Menu"
                aria-expanded={menuAberto}
                onClick={() => setMenuAberto(!menuAberto)}
            >
                ☰
            </button>

            <nav className={menuAberto ? styles.aberto : undefined}>
                {links.map(([nome, para]) => (
                    <NavLink key={para} to={para} onClick={() => setMenuAberto(false)}>{nome}</NavLink>
                ))}
                {usuario ? (
                    <>
                        {usuario.funcao === "Admin" && (
                            <NavLink to="/usuarios" onClick={() => setMenuAberto(false)}>Usuários</NavLink>
                        )}
                        <button type="button" className={styles.conta} onClick={() => { sair(); setMenuAberto(false); }}>Sair</button>
                    </>
                ) : (
                    <NavLink to="/login" className={({ isActive }) => `${styles.conta}${isActive ? " active" : ""}`} onClick={() => setMenuAberto(false)}>Entrar</NavLink>
                )}
            </nav>
        </header>
    );
};

export default Header;
