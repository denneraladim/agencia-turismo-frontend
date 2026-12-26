import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesAlterarSenha, schemaAlterarSenha, type AlterarSenhaFormData } from "../../types/acessoSchema";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "../Usuarios/Usuarios.module.scss";
import { useAuth } from "../../contexts/auth";
import { api, mensagemDe } from "../../services/api";
import FeedbackModal from "../../Components/FeedbackModal";
import CampoSenha from "../../Components/CampoSenha";

const campos: [keyof AlterarSenhaFormData, string, string][] = [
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
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AlterarSenhaFormData>({
        resolver: yupResolver(schemaAlterarSenha),
        defaultValues: defaultValuesAlterarSenha,
    });
    const [erro, setErro] = useState("");
    const [alterada, setAlterada] = useState(false);

    const salvar = handleSubmit(async ({ senhaAtual, novaSenha }) => {
        setErro("");
        try {
            await api("/usuarios/senha", "PUT", { senhaAtual, novaSenha });
            setAlterada(true);
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-senha">
            <form className={`${styles.janela} ${styles.centro}`} onSubmit={salvar} noValidate>
                <h1 id="titulo-senha">Alterar senha</h1>
                {erro && <p className={styles.erro} role="alert">{erro}</p>}
                {campos.map(([campo, rotulo, preenchimento]) => (
                    <CampoSenha
                        key={campo}
                        rotulo={rotulo}
                        autoComplete={preenchimento}
                        erro={errors[campo]?.message}
                        {...register(campo)}
                    />
                ))}
                <div className={styles.botoes}>
                    <button type="button" onClick={voltar}>Voltar</button>
                    <button type="submit" className={styles.principal} disabled={isSubmitting}>Salvar</button>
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
