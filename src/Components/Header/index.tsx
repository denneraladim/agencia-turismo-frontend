import { useEffect, useState, type MouseEvent } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../img/logo.svg";
import styles from "./Header.module.scss";
import { useAuth } from "../../contexts/auth";
import Icone, { type NomeIcone } from "./icones";

const links: [string, string, NomeIcone][] = [
    ["Home", "/", "home"],
    ["Sobre", "/sobre", "sobre"],
    ["Destinos", "/destinos", "destinos"],
    ["Orçamento", "/reserva", "orcamento"],
    ["Contatos", "/contatos", "contatos"],
    ["Privacidade", "/privacidade", "privacidade"],
];

const Header = () => {
    const [menuAberto, setMenuAberto] = useState(false);
    const { usuario, sair } = useAuth();
    const fechar = () => setMenuAberto(false);

    useEffect(() => {
        const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
        window.addEventListener("keydown", aoTeclar);
        return () => window.removeEventListener("keydown", aoTeclar);
    }, []);

    // barra recolhida (telas largas): o clique no ícone só abre o menu, como no Ananias
    const abrirAntes = (e: MouseEvent<HTMLElement>) => {
        if (menuAberto || !(e.target as Element).closest("a, button")) return;
        e.preventDefault();
        e.stopPropagation();
        setMenuAberto(true);
    };

    const item = (nome: string, para: string, icone: NomeIcone) => (
        <NavLink key={para} to={para} title={nome} onClick={fechar}>
            <Icone nome={icone} />
            <span className={styles.texto}>{nome}</span>
        </NavLink>
    );

    return (
        <header>
            {/* celular: botão flutuante que abre o menu */}
            {!menuAberto && (
                <button type="button" className={styles.flutuante} aria-label="Abrir menu" onClick={() => setMenuAberto(true)}>
                    <Icone nome="menu" />
                </button>
            )}

            {menuAberto && <button type="button" className={styles.fundo} aria-label="Fechar menu" onClick={fechar} />}

            <div className={`${styles.sidebar}${menuAberto ? ` ${styles.aberto}` : ""}`}>
                <div className={styles.topo}>
                    <button
                        type="button"
                        className={styles.alternar}
                        aria-label="Menu"
                        aria-expanded={menuAberto}
                        onClick={() => setMenuAberto(!menuAberto)}
                    >
                        <Icone nome={menuAberto ? "fechar" : "menu"} />
                    </button>
                    <Link to="/" className={styles.logo} onClick={fechar}>
                        <img src={Logo} alt="Logo da Agência Travel" />
                    </Link>
                </div>

                <nav aria-label="Menu principal" onClickCapture={abrirAntes}>
                    {links.map(([nome, para, icone]) => item(nome, para, icone))}
                    {usuario?.funcao === "Admin" && item("Pedidos", "/pedidos", "pedidos")}
                    {usuario?.funcao === "Admin" && item("Gerenciar destinos", "/gerenciar-destinos", "editar")}
                    {usuario?.funcao === "Admin" && item("Usuários", "/usuarios", "usuarios")}
                    {usuario && item("Senha", "/senha", "senha")}
                    {usuario ? (
                        <button type="button" title="Sair" onClick={() => { sair(); fechar(); }}>
                            <Icone nome="sair" />
                            <span className={styles.texto}>Sair</span>
                        </button>
                    ) : (
                        item("Entrar", "/login", "entrar")
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
