import Logo from "../img/logo.svg";

import styles from "./Header.module.scss";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className={styles.header}>
            <Link to='/' className={styles.logo}>
                <img src={Logo} alt="Logo da Agência Travel"/>
            </Link>
            <nav>
                <Link to='/'>Home</Link>
                <Link to='/sobre'>Sobre</Link>
                <Link to='/destinos'>Destinos</Link>
                <Link to='/reserva'>Reserva</Link>
                <Link to='/contatos'>Contatos</Link>
            </nav>
        </header>
    )
}

export default Header;