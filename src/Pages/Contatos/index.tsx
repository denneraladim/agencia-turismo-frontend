
import { Link } from "react-router-dom";
import Banner from "../../Components/Banner";
import { agencia } from "../../data/agencia";
import styles from "./Contatos.module.scss";

const Contatos = () => {
    return (
        <section className={styles.contatos}>
            <Banner titulo="Contato" subtitulo="Fale conosco" />

            <address>
                <div className={styles.bloco}>
                    <h2>Horário</h2>
                    <p>Segunda a sexta, das 09h às 18h</p>
                </div>
                <div className={styles.bloco}>
                    <h2>Telefone</h2>
                    <a href={`tel:+55${agencia.telefone.replace(/\D/g, "")}`}>{agencia.telefone}</a>
                </div>
                <div className={styles.bloco}>
                    <h2>E-mail</h2>
                    <a href={`mailto:${agencia.email}`}>{agencia.email}</a>
                </div>
            </address>

            <p className={styles.chamada}>
                Quer saber o preço de uma viagem? <Link to="/reserva">Peça um orçamento</Link>.
            </p>
        </section>
    )
}

export default Contatos;
