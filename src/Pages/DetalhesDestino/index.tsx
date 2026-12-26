
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { AVISO_ACORDANDO, useDestinos } from "../../data/useDestinos";
import { formatarDuracao, formatarPreco, itensInclusos, itensNaoInclusos, slugDestino } from "../../data/destinos";
import { fotoDestino } from "../../data/fotos";
import NotFound from "../NotFound";
import styles from "./DetalhesDestino.module.scss";

const DetalhesDestino = () => {
    const { slug } = useParams();
    const { destinos, erro, acordando } = useDestinos();
    const destino = destinos?.find(({ local }) => slugDestino(local) === slug);

    // a página abre no topo, mesmo que o card clicado esteja no fim da lista
    useEffect(() => {
        document.documentElement.scrollTop = 0;
    }, [slug]);

    if (erro) return <section className={styles.detalhes}><p role="alert">{erro}</p></section>;
    if (!destinos) return <section className={styles.detalhes}><p role="status">{acordando ? AVISO_ACORDANDO : "Carregando destino..."}</p></section>;
    if (!destino) return <NotFound />;

    const { local, cidade, uf, preco, dias, descricao } = destino;

    return (
        <section className={styles.detalhes}>
            <Link to="/destinos" className={styles.voltar}>← Voltar aos destinos</Link>

            {fotoDestino(local) && <img src={fotoDestino(local)} alt="" />}

            <div>
                <h1>{local}</h1>
                <p>{cidade} - {uf}</p>
                <p>{descricao}</p>
                <p>{formatarDuracao(dias)}</p>
                <p>A partir de: <strong>{formatarPreco(preco)}</strong></p>

                <h2>O que está incluso</h2>
                <ul>
                    {itensInclusos(destino).map((item) => <li key={item}>{item}</li>)}
                </ul>

                <h2>Não incluso</h2>
                <ul>
                    {itensNaoInclusos(destino).map((item) => <li key={item}>{item}</li>)}
                </ul>

                <p className={styles.aviso}>Site fictício: preços e itens são apenas exemplos.</p>

                <div className={styles.botoes}>
                    <Link to={`/reserva?destino=${encodeURIComponent(local)}`}>Pedir orçamento</Link>
                </div>
            </div>
        </section>
    );
};

export default DetalhesDestino;
