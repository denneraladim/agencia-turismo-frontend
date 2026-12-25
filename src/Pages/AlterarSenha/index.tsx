import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "../Usuarios/Usuarios.module.scss";
import { useAuth } from "../../contexts/auth";
import { api, mensagemDe } from "../../services/api";
import FeedbackModal from "../../Components/FeedbackModal";
import CampoSenha from "../../Components/CampoSenha";

const vazio = { senhaAtual: "", novaSenha: "", confirmacao: "" };

const campos: [keyof typeof vazio, string, string][] = [
    ["senhaAtual", "Senha atual", "current-password"],
    ["novaSenha", "Nova senha (mínimo de 8 caracteres)", "new-password"],
    ["confirmacao", "Confirme a nova senha", "new-password"],
];

const AlterarSenha = () => {
    const { sair } = useAuth();
    const navegar = useNavigate();
    // "default" = a página foi aberta direto, então não há para onde voltar
    const { key } = useLocation();
    const voltar = () => (key === "default" ? navegar("/") : navegar(-1));
    const [dados, setDados] = useState(vazio);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [alterada, setAlterada] = useState(false);

    const salvar = async (evento: FormEvent) => {
        evento.preventDefault();
        if (dados.novaSenha !== dados.confirmacao) return setErro("A confirmação é diferente da nova senha.");

        setErro("");
        setEnviando(true);
        try {
            await api("/usuarios/senha", "PUT", { senhaAtual: dados.senhaAtual, novaSenha: dados.novaSenha });
            setAlterada(true);
        } catch (falha) {
            setErro(mensagemDe(falha));
        } finally {
            setEnviando(false);
        }
    };

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-senha">
            <form className={`${styles.janela} ${styles.centro}`} onSubmit={salvar}>
                <h1 id="titulo-senha">Alterar senha</h1>
                {erro && <p className={styles.erro} role="alert">{erro}</p>}
                {campos.map(([campo, rotulo, preenchimento]) => (
                    <CampoSenha
                        key={campo}
                        rotulo={rotulo}
                        autoComplete={preenchimento}
                        minLength={campo === "senhaAtual" ? undefined : 8}
                        value={dados[campo]}
                        onChange={(e) => setDados({ ...dados, [campo]: e.target.value })}
                        required
                    />
                ))}
                <div className={styles.botoes}>
                    <button type="button" onClick={voltar}>Voltar</button>
                    <button type="submit" className={styles.principal} disabled={enviando}>Salvar</button>
                </div>
            </form>

            {/* a API invalida o token antigo, então é preciso entrar de novo */}
            {alterada && (
                <FeedbackModal titulo="Senha alterada!" mensagem="Entre novamente com a nova senha." onClose={sair} />
            )}
        </section>
    );
};

export default AlterarSenha;
