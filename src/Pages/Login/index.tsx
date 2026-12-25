import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { useAuth } from "../../contexts/auth";
import { mensagemDe } from "../../services/api";

const Login = () => {
    const { usuario, entrar } = useAuth();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [ajudaSenha, setAjudaSenha] = useState(false);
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
        <CartaoAcesso titulo="Entrar">
            {erro && <div className={styles.erro} role="alert">{erro}</div>}

            <form onSubmit={enviar}>
                <div className={styles.campo}>
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <CampoSenha
                    rotulo="Senha"
                    autoComplete="current-password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />

                <button type="submit" className={styles.principal} disabled={enviando}>Entrar</button>
            </form>

            <div className={styles.links}>
                <Link to="/cadastro">Cadastrar</Link>
                <span aria-hidden="true">|</span>
                <button type="button" aria-expanded={ajudaSenha} onClick={() => setAjudaSenha(!ajudaSenha)}>
                    Esqueceu a senha?
                </button>
            </div>

            {ajudaSenha && (
                <p className={styles.aviso}>
                    Ainda não há recuperação de senha. Peça ao administrador para recriar o seu acesso.
                </p>
            )}
        </CartaoAcesso>
    );
};

export default Login;
