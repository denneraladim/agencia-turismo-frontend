
import styles from "./Destinos.module.scss";
import { AVISO_ACORDANDO, useDestinos } from "../../data/useDestinos";
import CardPacote from "../../Components/CardPacote";

const Destinos = () => {
    const { destinos, erro, acordando } = useDestinos();

    return (
        <section className={styles.destinos}>
            <h1>Destinos</h1>
            <p className={styles.intro}>Preços ilustrativos, consulte a agência.</p>

            {erro && <p className={styles.intro} role="alert">{erro}</p>}
            {!destinos && !erro && <p className={styles.intro} role="status">{acordando ? AVISO_ACORDANDO : "Carregando destinos..."}</p>}

            <ul className={styles.lista}>
                {destinos?.map((destino) => <CardPacote key={destino.local} {...destino} />)}
            </ul>
        </section>
    )
}

export default Destinos;
