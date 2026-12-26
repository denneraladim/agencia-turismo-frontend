import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import { api, mensagemDe } from "../../services/api";

const RecuperarSenha = () => {
    const [email, setEmail] = useState("");
    const [aviso, setAviso] = useState("");
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        setErro("");
        setAviso("");
        setEnviando(true);
        try {
            const { message } = await api<{ message: string }>("/senha/esqueci", "POST", { email });
            setAviso(message);
        } catch (falha) {
            setErro(mensagemDe(falha));
        } finally {
            setEnviando(false);
        }
    };

    return (
        <CartaoAcesso titulo="Recuperar senha">
            {erro && <div className={styles.erro} role="alert">{erro}</div>}
            {aviso && <p className={styles.aviso} role="status">{aviso}</p>}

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
                <button type="submit" className={styles.principal} disabled={enviando}>Gerar link</button>
            </form>

            <div className={styles.links}>
                <Link to="/login">Voltar para o login</Link>
            </div>
        </CartaoAcesso>
    );
};

export default RecuperarSenha;
