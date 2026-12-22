import styles from "./Destinos.module.scss";
import { destinos, formatarPreco } from "../../data/destinos";

const Destinos = () => {
    return (
        <section className={styles.destinos} aria-labelledby="titulo-destinos">
            <h1 id="titulo-destinos">Destinos</h1>
            <p className={styles.intro}>Alguns locais muito procurados por brasileiros e estrangeiros. Preços ilustrativos, consulte a agência.</p>

            <ul className={styles.lista}>
                {destinos.map(({ local, cidade, uf, preco }) => (
                    <li key={`${cidade}-${local}`} className={styles.card}>
                        <h2>{local}</h2>
                        <p className={styles.cidade}>{cidade} - {uf}</p>
                        <p className={styles.preco}>{formatarPreco(preco)}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Destinos;
