import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesLogin, schemaLogin, type LoginFormData } from "../../types/acessoSchema";
import ErroCampo from "../../Components/ErroCampo";
import { Link, Navigate } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { useAuth } from "../../contexts/auth";
import { mensagemDe } from "../../services/api";
import { AVISO_ACORDANDO } from "../../data/useDestinos";
import { useEsperaServidor } from "../../data/useEsperaServidor";
import TourGuiado from "../../Components/TourGuiado";
import { loginTour } from "../../tours/loginTour";

const Login = () => {
    const { usuario, entrar, entrarDemo } = useAuth();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
        resolver: yupResolver(schemaLogin),
        defaultValues: defaultValuesLogin,
    });
    const [erro, setErro] = useState("");
    const { acordando, esperarServidor } = useEsperaServidor();
    const [entrandoDemo, setEntrandoDemo] = useState(false);

    if (usuario) return <Navigate to="/" replace />;

    const acessar = async (entrada: () => Promise<void>) => {
        setErro("");
        try {
            if (await esperarServidor()) await entrada();
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    };

    const enviar = handleSubmit(({ email, senha }) => acessar(() => entrar(email, senha)));

    return (
        <CartaoAcesso titulo="Entrar">
            <TourGuiado passos={loginTour} rotulo="Como funciona o login" />

            {erro && <div className={styles.erro} role="alert">{erro}</div>}

            {acordando && <p className={styles.aviso} role="status">{AVISO_ACORDANDO}</p>}

            <form onSubmit={enviar} noValidate>
                <div className={styles.campo} data-tour="login-email">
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

                <div data-tour="login-senha">
                    <CampoSenha
                        rotulo="Senha"
                        autoComplete="current-password"
                        erro={errors.senha?.message}
                        {...register("senha")}
                    />
                </div>

                <button type="submit" data-tour="login-entrar" className={styles.principal} disabled={isSubmitting || entrandoDemo}>Entrar</button>
            </form>

            <button type="button" className={styles.opcao} data-tour="login-demo"
                aria-labelledby="demo-titulo" aria-describedby="demo-detalhe" disabled={isSubmitting || entrandoDemo} onClick={async () => {
                setEntrandoDemo(true);
                await acessar(entrarDemo);
                setEntrandoDemo(false);
            }}>
                <span id="demo-titulo">Entrar como Admin (demonstração)</span>
                <small id="demo-detalhe">Conheça o sistema completo</small>
            </button>

            <Link to="/cadastro" data-tour="login-conta" className={styles.opcao} aria-labelledby="conta-titulo" aria-describedby="conta-detalhe">
                <span id="conta-titulo">Criar conta</span>
                <small id="conta-detalhe">Acesso de Atendente</small>
            </Link>

            {import.meta.env.DEV && (
                <div className={styles.links}>
                    <Link to="/recuperar-senha">Esqueceu a senha?</Link>
                </div>
            )}
        </CartaoAcesso>
    );
};

export default Login;
