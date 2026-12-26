import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesRecuperarSenha, schemaRecuperarSenha, type RecuperarSenhaFormData } from "../../types/acessoSchema";
import ErroCampo from "../../Components/ErroCampo";
import { Link } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import { api, mensagemDe } from "../../services/api";

const RecuperarSenha = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RecuperarSenhaFormData>({
        resolver: yupResolver(schemaRecuperarSenha),
        defaultValues: defaultValuesRecuperarSenha,
    });
    const [aviso, setAviso] = useState("");
    const [erro, setErro] = useState("");

    const enviar = handleSubmit(async ({ email }) => {
        setErro("");
        setAviso("");
        try {
            const { message } = await api<{ message: string }>("/senha/esqueci", "POST", { email });
            setAviso(message);
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <CartaoAcesso titulo="Recuperar senha">
            {erro && <div className={styles.erro} role="alert">{erro}</div>}
            {aviso && <p className={styles.aviso} role="status">{aviso}</p>}

            <form onSubmit={enviar} noValidate>
                <div className={styles.campo}>
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        aria-invalid={Boolean(errors.email)}
                        className={errors.email ? styles.inputError : ""}
                        {...register("email")}
                    />
                    <ErroCampo mensagem={errors.email?.message} />
                </div>
                <button type="submit" className={styles.principal} disabled={isSubmitting}>Gerar link</button>
            </form>

            <div className={styles.links}>
                <Link to="/login">Voltar para o login</Link>
            </div>
        </CartaoAcesso>
    );
};

export default RecuperarSenha;
