
import styles from "./Footer.module.scss";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            Agencia Turismo &copy;{new Date().getFullYear()}
        </footer>
    )
}

export default Footer;


