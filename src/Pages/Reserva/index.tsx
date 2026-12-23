
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./Reserva.module.scss";
import { destinos } from "../../data/destinos";
import FeedbackModal from "../../Components/FeedbackModal";

const Reserva = () => {
    // nome de quem pediu; null enquanto não houve pedido
    const [enviado, setEnviado] = useState<string | null>(null);
    const [parametros] = useSearchParams();
    // preenchido quando a pessoa chega pelo card de um destino
    const escolhido = destinos.find(({ local }) => local === parametros.get("destino"))?.local ?? "";

    const enviar = (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        const formulario = evento.currentTarget;
        setEnviado(String(new FormData(formulario).get("nome")).trim());
        formulario.reset();
    };

    return (
        <section className={styles.reserva} aria-labelledby="titulo-reserva">
            <h1 id="titulo-reserva">Faça seu pedido</h1>

            <form onSubmit={enviar}>
                <h2>Informações e reservas</h2>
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
                    <select name="destino" defaultValue={escolhido} required>
                        <option value="" disabled>Para onde você quer ir?</option>
                        {destinos.map(({ local }) => <option key={local}>{local}</option>)}
                    </select>
                </label>
                <button type="submit">Pedir orçamento</button>

                {/* ATENÇÃO: ainda não há servidor, o pedido não é transmitido; ligar o envio antes de publicar */}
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
