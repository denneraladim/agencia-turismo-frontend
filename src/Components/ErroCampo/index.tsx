import styles from "./ErroCampo.module.scss";

const ErroCampo = ({ mensagem }: { mensagem?: string }) =>
    mensagem ? <span className={styles.erroCampo}>{mensagem}</span> : null;

export default ErroCampo;
