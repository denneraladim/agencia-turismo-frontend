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
            {erro && <div className={styles.erro} role="alert">{erro}</div>}

            {acordando && <p className={styles.aviso} role="status">{AVISO_ACORDANDO}</p>}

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

                <CampoSenha
                    rotulo="Senha"
                    autoComplete="current-password"
                    erro={errors.senha?.message}
                    {...register("senha")}
                />

                <button type="submit" className={styles.principal} disabled={isSubmitting || entrandoDemo}>Entrar</button>
            </form>

            <button type="button" className={styles.opcao}
                aria-labelledby="demo-titulo" aria-describedby="demo-detalhe" disabled={isSubmitting || entrandoDemo} onClick={async () => {
                setEntrandoDemo(true);
                await acessar(entrarDemo);
                setEntrandoDemo(false);
            }}>
                <span id="demo-titulo">Entrar como Admin (demonstração)</span>
                <small id="demo-detalhe">Conheça o sistema completo</small>
            </button>

            <Link to="/cadastro" className={styles.opcao} aria-labelledby="conta-titulo" aria-describedby="conta-detalhe">
                <span id="conta-titulo">Criar conta</span>
                <small id="conta-detalhe">Acesso de Atendente</small>
            </Link>

            {/* sem envio de e-mail, a recuperação só funciona em desenvolvimento */}
            {import.meta.env.DEV && (
                <div className={styles.links}>
                    <Link to="/recuperar-senha">Esqueceu a senha?</Link>
                </div>
            )}
        </CartaoAcesso>
    );
};

export default Login;
