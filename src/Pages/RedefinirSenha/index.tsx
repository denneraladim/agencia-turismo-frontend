import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { api, mensagemDe } from "../../services/api";
import { useAuth } from "../../contexts/auth";

const RedefinirSenha = () => {
    // o código vem depois do "#", que o navegador não envia ao servidor do site
    const codigo = useLocation().hash.slice(1);
    const { sair } = useAuth();
    const [senha, setSenha] = useState("");
    const [confirmacao, setConfirmacao] = useState("");
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [pronto, setPronto] = useState(false);

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        if (senha !== confirmacao) return setErro("As senhas são diferentes.");

        setErro("");
        setEnviando(true);
        try {
            await api("/senha/redefinir", "POST", { codigo, novaSenha: senha });
            sair(); // a sessão aberta com a senha antiga deixa de valer
            setPronto(true);
        } catch (falha) {
            setErro(mensagemDe(falha));
            setEnviando(false);
        }
    };

    return (
        <CartaoAcesso titulo="Nova senha">
            {erro && <div className={styles.erro} role="alert">{erro}</div>}

            {pronto && <p className={styles.aviso} role="status">Senha redefinida. Já pode entrar com a nova.</p>}

            {!pronto && codigo && (
                <form onSubmit={enviar}>
                    <CampoSenha
                        rotulo="Nova senha"
                        placeholder="Mínimo de 8 caracteres"
                        autoComplete="new-password"
                        minLength={8}
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />
                    <CampoSenha
                        rotulo="Confirmar senha"
                        autoComplete="new-password"
                        minLength={8}
                        value={confirmacao}
                        onChange={(e) => setConfirmacao(e.target.value)}
                        required
                    />
                    <button type="submit" className={styles.principal} disabled={enviando}>Salvar</button>
                </form>
            )}

            {!codigo && <p className={styles.erro}>Link incompleto. Peça um novo.</p>}

            <div className={styles.links}>
                <Link to="/login">Ir para o login</Link>
                <Link to="/recuperar-senha">Pedir novo link</Link>
            </div>
        </CartaoAcesso>
    );
};

export default RedefinirSenha;
