
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./Reserva.module.scss";
import { useDestinos } from "../../data/useDestinos";
import FeedbackModal from "../../Components/FeedbackModal";
import { api, mensagemDe } from "../../services/api";

const Reserva = () => {
    // nome de quem pediu; null enquanto não houve pedido
    const [enviado, setEnviado] = useState<string | null>(null);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState("");
    const [parametros] = useSearchParams();
    const { destinos, erro: erroDestinos } = useDestinos();
    // preenchido quando a pessoa chega pelo card de um destino
    const escolhido = destinos?.find(({ local }) => local === parametros.get("destino"))?.local ?? "";

    const enviar = async (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        const formulario = evento.currentTarget;
        const pedido = Object.fromEntries(new FormData(formulario));
        setErro("");
        setEnviando(true);
        try {
            await api("/pedidos", "POST", pedido);
            setEnviado(String(pedido.nome).trim());
            formulario.reset();
        } catch (falha) {
            setErro(mensagemDe(falha));
        } finally {
            setEnviando(false);
        }
    };

    return (
        <section className={styles.reserva} aria-labelledby="titulo-reserva">
            <h1 id="titulo-reserva">Faça seu pedido</h1>

            <form onSubmit={enviar}>
                <h2>Informações e reservas</h2>
                <p>Site de demonstração: use dados inventados.</p>
                <label>
                    Nome
                    <input name="nome" type="text" autoComplete="name" required />
                </label>
                <label>
                    Telefone
                    <input name="telefone" type="tel" autoComplete="tel" required />
                </label>
                <label>
                    Destino
                    {/* a key recria o campo quando os destinos chegam, para marcar o escolhido */}
                    <select key={escolhido} name="destino" defaultValue={escolhido} required>
                        <option value="" disabled>{destinos ? "Para onde você quer ir?" : "Carregando destinos..."}</option>
                        {destinos?.map(({ local }) => <option key={local}>{local}</option>)}
                    </select>
                </label>
                {(erro || erroDestinos) && <p role="alert">{erro || erroDestinos}</p>}
                <button type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Pedir orçamento"}</button>
            </form>

            {enviado !== null && (
                <FeedbackModal
                    titulo={`Obrigado, ${enviado}!`}
                    mensagem="A agência de turismo entrará em contato."
                    onClose={() => setEnviado(null)}
                />
            )}
        </section>
    )
}

export default Reserva;
