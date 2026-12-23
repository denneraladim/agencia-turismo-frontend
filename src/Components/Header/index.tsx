
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../img/logo.svg";
import styles from "./Header.module.scss";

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
            </nav>
        </header>
    );
};

export default Header;
