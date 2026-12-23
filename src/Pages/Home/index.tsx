import { Link } from "react-router-dom";
import styles from "./Home.module.scss";
import praia from "../img/praia.svg";

const Home = () => {
    return (
        <section className={styles.hero} style={{ backgroundImage: `url("${praia}")` }}>
            <h1>Sua próxima viagem começa aqui.</h1>
            <p>Seja bem-vindo à Agência Travel!</p>
            <Link to="/destinos">Ver destinos</Link>
        </section>
    )
}

export default Home;
