
import { Link } from "react-router-dom";
import { formatarDuracao, formatarPreco, slugDestino, type Destino } from "../../data/destinos";
import { fotoDestino } from "../../data/fotos";
import styles from "./CardPacote.module.scss";

const CardPacote = ({ local, cidade, uf, preco, dias, descricao }: Destino) => (
    <li className={styles.card}>
        {fotoDestino(local) && (
            <img
                src={fotoDestino(local)}
                alt=""
                loading="lazy"
                decoding="async"
            />
        )}
        <div className={styles.corpo}>
            <h2>{local}</h2>
            <p>{cidade} - {uf}</p>
            <p>{descricao}</p>
            <p>{formatarDuracao(dias)}</p>
            <p>A partir de: <strong>{formatarPreco(preco)}</strong></p>
            <div className={styles.botoes}>
                <Link to={`/destinos/${slugDestino(local)}`} className={styles.secundario}>
                    Saiba mais<span className={styles.oculto}> sobre {local}</span>
                </Link>
                <Link to={`/reserva?destino=${encodeURIComponent(local)}`}>Pedir orçamento</Link>
            </div>
        </div>
    </li>
);

export default CardPacote;
