import { useState, type InputHTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesCadastro, schemaCadastro, type CadastroFormData } from "../../types/acessoSchema";
import ErroCampo from "../../Components/ErroCampo";
import { Link, Navigate } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { useAuth } from "../../contexts/auth";
import { api, mensagemDe } from "../../services/api";
import { AVISO_ACORDANDO } from "../../data/useDestinos";
import { useEsperaServidor } from "../../data/useEsperaServidor";
import TourGuiado from "../../Components/TourGuiado";
import { cadastroTour } from "../../tours/cadastroTour";

const textos: [keyof CadastroFormData, string, InputHTMLAttributes<HTMLInputElement>][] = [
    ["nome", "Nome completo", { autoComplete: "name", placeholder: "Digite o seu nome completo" }],
    ["email", "E-mail", { type: "email", autoComplete: "email", placeholder: "Digite o seu e-mail" }],
    ["confirmarEmail", "Confirme seu e-mail", { type: "email", autoComplete: "email", placeholder: "Confirme seu e-mail" }],
];

const senhas: [keyof CadastroFormData, string, string][] = [
    ["senha", "Senha", "Mínimo de 8 caracteres"],
    ["confirmarSenha", "Confirmar senha", "Confirme a senha"],
];

const Cadastro = () => {
    const { usuario, entrar } = useAuth();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CadastroFormData>({
        resolver: yupResolver(schemaCadastro),
        defaultValues: defaultValuesCadastro,
    });
    const [erro, setErro] = useState("");
    const { acordando, esperarServidor } = useEsperaServidor();

    if (usuario) return <Navigate to="/" replace />;

    const enviar = handleSubmit(async ({ nome, email, senha }) => {
        setErro("");
        try {
            if (!(await esperarServidor())) return;
            await api("/cadastro", "POST", { nome, email, senha });
            await entrar(email, senha);
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <CartaoAcesso titulo="Cadastrar">
            <p className={styles.aviso}>Este é um site de demonstração: não use dados nem senhas reais.</p>
            <TourGuiado passos={cadastroTour} rotulo="Como criar a conta" />

            <form onSubmit={enviar} noValidate>
                {textos.map(([campo, rotulo, atributos]) => (
                    <div key={campo} className={styles.campo} data-tour={`cadastro-${campo}`}>
                        <label htmlFor={campo}>{rotulo} *</label>
                        <input
                            {...atributos}
                            id={campo}
                            aria-invalid={Boolean(errors[campo])}
                            className={errors[campo] ? styles.inputError : ""}
                            {...register(campo)}
                        />
                        <ErroCampo mensagem={errors[campo]?.message} />
                    </div>
                ))}

                {senhas.map(([campo, rotulo, dica]) => (
                    <div key={campo} data-tour={`cadastro-${campo}`}>
                        <CampoSenha
                            rotulo={`${rotulo} *`}
                            placeholder={dica}
                            autoComplete="new-password"
                            erro={errors[campo]?.message}
                            {...register(campo)}
                        />
                    </div>
                ))}

                {erro && <div className={styles.erro} role="alert">{erro}</div>}
                {acordando && <p className={styles.aviso} role="status">{AVISO_ACORDANDO}</p>}

                <button type="submit" data-tour="cadastro-enviar" className={styles.principal} disabled={isSubmitting}>Registrar gratuitamente</button>
            </form>

            <div className={styles.links}>
                <Link to="/login">Já tenho conta</Link>
            </div>
        </CartaoAcesso>
    );
};

export default Cadastro;
