import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./Usuarios.module.scss";
import { paraUsuario, type Usuario, type UsuarioApi } from "../../data/usuarios";
import { Role } from "../../types/roles";
import { schemaUsuario, type UsuarioFormData } from "../../types/usuarioSchema";
import { api, mensagemDe } from "../../services/api";
import CampoSenha from "../../Components/CampoSenha";
import ErroCampo from "../../Components/ErroCampo";
import TourGuiado from "../../Components/TourGuiado";
import { formularioUsuarioTour } from "../../tours/formularioUsuarioTour";

type FormularioUsuarioProps = {
    usuario: Usuario;
    proprio: boolean;
    onSalvo: (salvo: Usuario) => void;
    onCancelar: () => void;
};

const FormularioUsuario = ({ usuario, proprio, onSalvo, onCancelar }: FormularioUsuarioProps) => {
    const [erro, setErro] = useState("");
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<UsuarioFormData>({
        resolver: yupResolver(schemaUsuario),
        context: { novo: !usuario.id },
        defaultValues: { nome: usuario.nome, email: usuario.email, funcao: usuario.funcao, senhaInicial: "" },
    });

    const salvar = handleSubmit(async ({ nome, email, funcao, senhaInicial }) => {
        const corpo = { nome, email, role: Role[funcao] };
        setErro("");
        try {
            const salvo = usuario.id
                ? await api<UsuarioApi>(`/usuarios/${usuario.id}`, "PUT", corpo)
                : await api<UsuarioApi>("/usuarios", "POST", { ...corpo, senha: senhaInicial });
            onSalvo(paraUsuario(salvo));
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <div className={styles.fundo}>
            <form className={styles.janela} onSubmit={salvar} noValidate role="dialog" aria-modal="true" aria-labelledby="titulo-formulario">
                <h2 id="titulo-formulario">{usuario.id ? "Editar Usuário" : "Cadastrar Novo Usuário"}</h2>
                {erro && <p className={styles.erro} role="alert">{erro}</p>}
                <TourGuiado passos={formularioUsuarioTour} rotulo="Como preencher" />
                <div className={styles.campo} data-tour="usuario-nome">
                    <label>
                        Nome completo
                        <input autoFocus aria-invalid={Boolean(errors.nome)} className={errors.nome ? styles.inputError : ""} {...register("nome")} />
                    </label>
                    <ErroCampo mensagem={errors.nome?.message} />
                </div>
                <div className={styles.campo} data-tour="usuario-email">
                    <label>
                        E-mail
                        <input type="email" aria-invalid={Boolean(errors.email)} className={errors.email ? styles.inputError : ""} {...register("email")} disabled={proprio} />
                    </label>
                    <ErroCampo mensagem={errors.email?.message} />
                </div>
                {!usuario.id && (
                    <div data-tour="usuario-senha">
                        <CampoSenha
                            rotulo="Senha inicial (mínimo de 8 caracteres)"
                            autoComplete="new-password"
                            erro={errors.senhaInicial?.message}
                            {...register("senhaInicial")}
                        />
                    </div>
                )}
                <label data-tour="usuario-funcao">
                    Função
                    <select {...register("funcao")} disabled={proprio}>
                        <option>Atendente</option>
                        <option>Admin</option>
                    </select>
                </label>
                <div className={styles.botoes}>
                    <button type="button" onClick={onCancelar}>Cancelar</button>
                    <button type="submit" data-tour="usuario-salvar" className={styles.principal} disabled={isSubmitting}>Salvar</button>
                </div>
            </form>
        </div>
    );
};

export default FormularioUsuario;
