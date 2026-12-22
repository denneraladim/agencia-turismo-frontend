import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./Reserva.module.scss";
import { destinos, formatarPreco } from "../../data/destinos";

const hoje = () => new Date().toLocaleDateString("en-CA"); // aaaa-mm-dd no fuso local

const Reserva = () => {
    const [pedido, setPedido] = useState<string[] | null>(null);
    const [enviado, setEnviado] = useState(false);

    const enviar = (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        const dados = new FormData(evento.currentTarget);
        const campo = (nome: string) => String(dados.get(nome)).trim();

        const destino = destinos.find(({ local }) => local === campo("destino"));
        if (!destino) return;

        const pessoas = Number(campo("pessoas"));
        const resumo = [
            `Nome: ${campo("nome")}`,
            `Telefone: ${campo("telefone")}`,
            `Destino: ${destino.local} (${destino.cidade} - ${destino.uf})`,
            `Data: ${campo("data").split("-").reverse().join("/")}`,
            `Pessoas: ${pessoas}`,
            `Total estimado: ${formatarPreco(destino.preco * pessoas)}`,
        ];
        setPedido(resumo);
        // os dois botões validam o formulário; o value diz qual foi clicado
        const { submitter } = evento.nativeEvent as SubmitEvent;
        setEnviado(submitter?.getAttribute("value") === "enviar");
    };

    return (
        <section className={styles.reserva} aria-labelledby="titulo-reserva">
            <h1 id="titulo-reserva">Reserva</h1>
            <p className={styles.intro}>Faça seu pedido. Preços ilustrativos.</p>

            {/* qualquer alteração descarta o resumo antigo */}
            <form onSubmit={enviar} onChange={() => setPedido(null)}>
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
                    <select name="destino" defaultValue="" required>
                        <option value="" disabled>Escolha um destino</option>
                        {destinos.map(({ local, preco }) => (
                            <option key={local} value={local}>{local} - {formatarPreco(preco)}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Data da viagem
                    <input name="data" type="date" min={hoje()} required />
                </label>
                <label>
                    Número de pessoas
                    <input name="pessoas" type="number" min={1} max={20} defaultValue={1} required />
                </label>
                <div className={styles.acoes}>
                    <button type="submit" value="revisar">Revisar pedido</button>
                    <button type="submit" value="enviar">Enviar pedido</button>
                </div>
            </form>

            {pedido && (
                <div className={styles.resumo} role="status">
                    <h2>Confira seu pedido</h2>
                    <ul>
                        {pedido.map((linha) => <li key={linha}>{linha}</li>)}
                    </ul>
                    {/* ainda não há servidor: nada é transmitido, e a mensagem deixa isso claro */}
                    {enviado && (
                        <p>
                            O envio pelo site ainda não está disponível, então a agência não recebeu este pedido.
                            Fale com a gente pela página <Link to="/contatos">Contatos</Link>.
                        </p>
                    )}
                    {!enviado && <p>A reserva só vale depois da confirmação da agência.</p>}
                </div>
            )}
        </section>
    )
}

export default Reserva;
