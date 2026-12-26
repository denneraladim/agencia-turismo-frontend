import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { useAuth } from "../../contexts/auth";
import { mensagemDe } from "../../services/api";

const Login = () => {
    const { usuario, entrar, entrarDemo } = useAuth();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    if (usuario) return <Navigate to="/" replace />;

    const acessar = async (entrada: () => Promise<void>) => {
        setErro("");
        setEnviando(true);
        try {
            await entrada();
        } catch (falha) {
            setErro(mensagemDe(falha));
            setEnviando(false);
        }
    };

    const enviar = (evento: FormEvent) => {
        evento.preventDefault();
        acessar(() => entrar(email, senha));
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

            <button type="button" className={styles.secundario} disabled={enviando} onClick={() => acessar(entrarDemo)}>
                Entrar como Admin (demonstração)
            </button>

            <div className={styles.links}>
                <Link to="/cadastro">Cadastrar</Link>
                {/* sem envio de e-mail, a recuperação só funciona em desenvolvimento */}
                {import.meta.env.DEV && (
                    <>
                        <span aria-hidden="true">|</span>
                        <Link to="/recuperar-senha">Esqueceu a senha?</Link>
                    </>
                )}
            </div>
        </CartaoAcesso>
    );
};

export default Login;
