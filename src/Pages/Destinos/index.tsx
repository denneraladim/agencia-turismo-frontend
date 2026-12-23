
import styles from "./Destinos.module.scss";
import { destinos } from "../../data/destinos";
import CardPacote from "../../Components/CardPacote";

const Destinos = () => {
    return (
        <section className={styles.destinos}>
            <h1>Destinos</h1>
            <p className={styles.intro}>Preços ilustrativos, consulte a agência.</p>

            <ul className={styles.lista}>
                {destinos.map((destino) => <CardPacote key={destino.local} {...destino} />)}
            </ul>
        </section>
    )
}

export default Destinos;
