import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import styles from "./Login.module.scss";
import { useAuth } from "../../contexts/auth";
import { acessoDemo } from "../../data/usuarios";
import { mensagemDe } from "../../services/api";

const Login = () => {
    const { usuario, entrar } = useAuth();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    if (usuario) return <Navigate to={usuario.funcao === "Admin" ? "/usuarios" : "/"} replace />;

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        setErro("");
        setEnviando(true);
        try {
            await entrar(email, senha);
        } catch (falha) {
            setErro(mensagemDe(falha));
            setEnviando(false);
        }
    };

    return (
        <main className={styles.login}>
            <div className={styles.card}>
                <h1>Agência Travel</h1>
                <p>Entre com suas credenciais para acessar o sistema.</p>
                <p className={styles.demo}>
                    <strong>Acesso de demonstração.</strong><br />
                    Administrador: {acessoDemo.email}.<br />
                    Outros usuários: use o e-mail cadastrado.<br />
                    Senha inicial de demonstração: <strong>{acessoDemo.senha}</strong>.
                </p>

                {erro && <div className={styles.erro} role="alert">{erro}</div>}

                <form onSubmit={enviar}>
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="senha">Senha.</label>
                    <div className={styles.senha}>
                        <input
                            id="senha"
                            type={mostrarSenha ? "text" : "password"}
                            autoComplete="current-password"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                        <button type="button" aria-pressed={mostrarSenha} onClick={() => setMostrarSenha(!mostrarSenha)}>
                            {mostrarSenha ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>

                    <button type="submit" className={styles.entrar} disabled={enviando}>Entrar</button>
                </form>

                <Link to="/" className={styles.link}>Voltar para o início</Link>
            </div>
        </main>
    );
};

export default Login;
