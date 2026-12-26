import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesRedefinirSenha, schemaRedefinirSenha, type RedefinirSenhaFormData } from "../../types/acessoSchema";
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
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RedefinirSenhaFormData>({
        resolver: yupResolver(schemaRedefinirSenha),
        defaultValues: defaultValuesRedefinirSenha,
    });
    const [erro, setErro] = useState("");
    const [pronto, setPronto] = useState(false);

    const enviar = handleSubmit(async ({ senha }) => {
        setErro("");
        try {
            await api("/senha/redefinir", "POST", { codigo, novaSenha: senha });
            sair(); // a sessão aberta com a senha antiga deixa de valer
            setPronto(true);
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <CartaoAcesso titulo="Nova senha">
            {erro && <div className={styles.erro} role="alert">{erro}</div>}

            {pronto && <p className={styles.aviso} role="status">Senha redefinida. Já pode entrar com a nova.</p>}

            {!pronto && codigo && (
                <form onSubmit={enviar} noValidate>
                    <CampoSenha
                        rotulo="Nova senha"
                        placeholder="Mínimo de 8 caracteres"
                        autoComplete="new-password"
                        erro={errors.senha?.message}
                        {...register("senha")}
                    />
                    <CampoSenha
                        rotulo="Confirmar senha"
                        autoComplete="new-password"
                        erro={errors.confirmacao?.message}
                        {...register("confirmacao")}
                    />
                    <button type="submit" className={styles.principal} disabled={isSubmitting}>Salvar</button>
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
