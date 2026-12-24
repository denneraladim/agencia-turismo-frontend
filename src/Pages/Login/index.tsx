import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import styles from "./Login.module.scss";
import { useAuth } from "../../contexts/auth";
import { acessoDemo } from "../../data/usuarios";

const Login = () => {
    const { usuario, entrar } = useAuth();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState("");

    if (usuario) return <Navigate to={usuario.funcao === "Admin" ? "/usuarios" : "/"} replace />;

    const enviar = (evento: FormEvent) => {
        evento.preventDefault();
        if (!entrar(email, senha)) setErro("E-mail ou senha incorretos.");
    };

    return (
        <main className={styles.login}>
            <div className={styles.card}>
                <h1>Agência Travel</h1>
                <p>Entre com suas credenciais para acessar o sistema.</p>
                <p className={styles.demo}>
                    <strong>Acesso de demonstração</strong><br />
                    Administrador: {acessoDemo.email}<br />
                    Usuários que você cadastrar: o e-mail de cada um<br />
                    Senha para todos: <strong>{acessoDemo.senha}</strong>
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

                    <label htmlFor="senha">Senha</label>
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

                    <button type="submit" className={styles.entrar}>Entrar</button>
                </form>

                <Link to="/" className={styles.link}>Voltar para o início</Link>
            </div>
        </main>
    );
};

export default Login;
