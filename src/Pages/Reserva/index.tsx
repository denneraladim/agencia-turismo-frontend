import { useState, type FormEvent } from "react";
import styles from "./Reserva.module.scss";
import { destinos, formatarPreco } from "../../data/destinos";

const EMAIL_AGENCIA = "agenciatravel@gmail.com";

const hoje = () => new Date().toLocaleDateString("en-CA"); // aaaa-mm-dd no fuso local

const Reserva = () => {
    const [pedido, setPedido] = useState<{ resumo: string[]; link: string } | null>(null);

    const enviar = (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        const dados = new FormData(evento.currentTarget);
        const campo = (nome: string) => String(dados.get(nome)).trim();

        const destino = destinos.find(({ local }) => local === campo("destino"));
        if (!destino) return;

        const pessoas = Number(campo("pessoas"));
        const resumo = [
            `Nome: ${campo("nome")}`,
            `E-mail: ${campo("email")}`,
            `Telefone: ${campo("telefone")}`,
            `Destino: ${destino.local} (${destino.cidade} - ${destino.uf})`,
            `Data: ${campo("data").split("-").reverse().join("/")}`,
            `Pessoas: ${pessoas}`,
            `Total estimado: ${formatarPreco(destino.preco * pessoas)}`,
        ];
        const assunto = encodeURIComponent(`Pedido de reserva - ${destino.local}`);
        const corpo = encodeURIComponent(resumo.join("\n"));

        setPedido({ resumo, link: `mailto:${EMAIL_AGENCIA}?subject=${assunto}&body=${corpo}` });
    };

    return (
        <section className={styles.reserva} aria-labelledby="titulo-reserva">
            <h1 id="titulo-reserva">Reserva</h1>
            <p className={styles.intro}>Preencha o pedido e envie para a agência. Preços ilustrativos.</p>

            {/* qualquer alteração descarta o resumo antigo */}
            <form onSubmit={enviar} onChange={() => setPedido(null)}>
                <label>
                    Nome
                    <input name="nome" type="text" autoComplete="name" required />
                </label>
                <label>
                    E-mail
                    <input name="email" type="email" autoComplete="email" required />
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
                <button type="submit">Revisar pedido</button>
            </form>

            {pedido && (
                <div className={styles.resumo} role="status">
                    <h2>Confira seu pedido</h2>
                    <ul>
                        {pedido.resumo.map((linha) => <li key={linha}>{linha}</li>)}
                    </ul>
                    <a href={pedido.link}>Enviar por e-mail</a>
                    <p>A reserva só vale depois da confirmação da agência.</p>
                </div>
            )}
        </section>
    )
}

export default Reserva;
