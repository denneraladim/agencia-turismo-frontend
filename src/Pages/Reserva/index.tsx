
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { defaultValuesReserva, schemaReserva, type ReservaFormData } from "../../types/reservaSchema";
import { formatarTelefone } from "../../utils/formatters";
import ErroCampo from "../../Components/ErroCampo";
import { useSearchParams } from "react-router-dom";
import styles from "./Reserva.module.scss";
import { AVISO_ACORDANDO, useDestinos } from "../../data/useDestinos";
import FeedbackModal from "../../Components/FeedbackModal";
import { api, mensagemDe } from "../../services/api";

const Reserva = () => {
    // nome de quem pediu; null enquanto não houve pedido
    const [enviado, setEnviado] = useState<string | null>(null);
    const [erro, setErro] = useState("");
    const [parametros] = useSearchParams();
    const { destinos, erro: erroDestinos, acordando } = useDestinos();
    // preenchido quando a pessoa chega pelo card de um destino
    const escolhido = destinos?.find(({ local }) => local === parametros.get("destino"))?.local ?? "";

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ReservaFormData>({
        resolver: yupResolver(schemaReserva),
        defaultValues: defaultValuesReserva,
    });

    // os destinos chegam depois da página, então o escolhido é marcado aqui
    useEffect(() => {
        if (escolhido) setValue("destino", escolhido);
    }, [escolhido, setValue]);

    const { onChange: onChangeTelefone, ...registerTelefone } = register("telefone");

    const enviar = handleSubmit(async ({ nome, telefone, destino }) => {
        setErro("");
        try {
            await api("/pedidos", "POST", { nome, telefone, destino });
            setEnviado(nome);
            reset({ ...defaultValuesReserva, destino: escolhido });
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    });

    return (
        <section className={styles.reserva} aria-labelledby="titulo-reserva">
            <h1 id="titulo-reserva">Faça seu pedido</h1>

            <form onSubmit={enviar} noValidate>
                <h2>Informações e reservas</h2>
                <p>Site de demonstração: use dados inventados.</p>
                <div className={styles.campo}>
                    <label>
                        Nome
                        <input type="text" autoComplete="name" aria-invalid={Boolean(errors.nome)} className={errors.nome ? styles.inputError : ""} {...register("nome")} />
                    </label>
                    <ErroCampo mensagem={errors.nome?.message} />
                </div>
                <div className={styles.campo}>
                    <label>
                        Telefone
                        <input
                            type="tel"
                            autoComplete="tel"
                            placeholder="(31) 99999-9999"
                            maxLength={15}
                            aria-invalid={Boolean(errors.telefone)}
                            {...registerTelefone}
                            onChange={(e) => {
                                onChangeTelefone(e);
                                setValue("telefone", formatarTelefone(e.target.value), { shouldValidate: true });
                            }}
                            className={errors.telefone ? styles.inputError : ""}
                        />
                    </label>
                    <ErroCampo mensagem={errors.telefone?.message} />
                </div>
                <div className={`${styles.campo} ${styles.campoInteiro}`}>
                    <label>
                        Destino
                        <select aria-invalid={Boolean(errors.destino)} className={errors.destino ? styles.inputError : ""} {...register("destino")}>
                            <option value="" disabled>{destinos ? "Para onde você quer ir?" : acordando ? AVISO_ACORDANDO : "Carregando destinos..."}</option>
                            {destinos?.map(({ local }) => <option key={local}>{local}</option>)}
                        </select>
                    </label>
                    <ErroCampo mensagem={errors.destino?.message} />
                </div>
                {(erro || erroDestinos) && <p role="alert">{erro || erroDestinos}</p>}
                <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Enviando..." : "Pedir orçamento"}</button>
            </form>

            {enviado !== null && (
                <FeedbackModal
                    titulo={`Obrigado, ${enviado}!`}
                    mensagem="Pedido recebido! Este é um site de demonstração, então ninguém entrará em contato."
                    onClose={() => setEnviado(null)}
                />
            )}
        </section>
    )
}

export default Reserva;
