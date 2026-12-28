import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "../Usuarios/Usuarios.module.scss";
import type { DestinoApi } from "../../data/destinos";
import { schemaDestino, separarPasseios, type DestinoFormulario } from "../../types/destinoSchema";
import { api, mensagemDe } from "../../services/api";
import ErroCampo from "../../Components/ErroCampo";
import TourGuiado from "../../Components/TourGuiado";
import { formularioDestinoTour } from "../../tours/formularioDestinoTour";

type FormularioDestinoProps = {
    destino: DestinoApi | null;
    simulacao: boolean;
    onSimulado: () => void;
    onSalvo: (salvo: DestinoApi) => void;
    onCancelar: () => void;
};

const campos = [
    { nome: "nome", rotulo: "Nome do destino", tipo: "text" },
    { nome: "cidade", rotulo: "Cidade", tipo: "text" },
    { nome: "uf", rotulo: "Estado (sigla)", tipo: "text" },
    { nome: "preco", rotulo: "Preço em reais", tipo: "number" },
    { nome: "dias", rotulo: "Duração em dias", tipo: "number" },
] as const;

const FormularioDestino = ({ destino, simulacao, onSimulado, onSalvo, onCancelar }: FormularioDestinoProps) => {
    const [erro, setErro] = useState("");
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(schemaDestino),
        defaultValues: {
            nome: destino?.nome ?? "",
            cidade: destino?.cidade ?? "",
            uf: destino?.uf ?? "",
            preco: destino?.preco as number,
            dias: destino?.dias as number,
            descricao: destino?.descricao ?? "",
            passeios: destino?.passeios.join("\n") ?? "",
            ativo: destino?.ativo ?? true,
        },
    });

    const salvar = handleSubmit(async ({ passeios, ...dados }: DestinoFormulario) => {
        const corpo = { ...dados, passeios: separarPasseios(passeios) };
        if (simulacao) return onSimulado();
        setErro("");
        try {
            onSalvo(destino
                ? await api<DestinoApi>(`/destinos/${destino.id}`, "PUT", corpo)
                : await api<DestinoApi>("/destinos", "POST", corpo));
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <div className={styles.fundo}>
            <form className={styles.janela} onSubmit={salvar} noValidate role="dialog" aria-modal="true" aria-labelledby="titulo-destino">
                <h2 id="titulo-destino">{destino ? "Editar Destino" : "Cadastrar Novo Destino"}</h2>
                {simulacao && <p>Simulação: você pode preencher e salvar, mas nada é gravado.</p>}
                <TourGuiado passos={formularioDestinoTour} rotulo="Como preencher" />
                {erro && <p className={styles.erro} role="alert">{erro}</p>}
                {campos.map(({ nome, rotulo, tipo }, indice) => (
                    <div key={nome} className={styles.campo} data-tour={`destino-${nome}`}>
                        <label>
                            {rotulo}
                            <input
                                type={tipo}
                                autoFocus={indice === 0}
                                aria-invalid={Boolean(errors[nome])}
                                className={errors[nome] ? styles.inputError : ""}
                                {...register(nome)}
                            />
                        </label>
                        <ErroCampo mensagem={errors[nome]?.message} />
                    </div>
                ))}
                <div className={styles.campo} data-tour="destino-descricao">
                    <label>
                        Descrição
                        <textarea rows={3} {...register("descricao")} />
                    </label>
                    <ErroCampo mensagem={errors.descricao?.message} />
                </div>
                <div className={styles.campo} data-tour="destino-passeios">
                    <label>
                        Passeios (um por linha)
                        <textarea rows={3} {...register("passeios")} />
                    </label>
                    <ErroCampo mensagem={errors.passeios?.message} />
                </div>
                <label className={styles.marcar} data-tour="destino-ativo">
                    <input type="checkbox" {...register("ativo")} />
                    Mostrar no site
                </label>
                <div className={styles.botoes}>
                    <button type="button" onClick={onCancelar}>Cancelar</button>
                    <button type="submit" data-tour="destino-salvar" className={styles.principal} disabled={isSubmitting}>Salvar</button>
                </div>
            </form>
        </div>
    );
};

export default FormularioDestino;
