import styles from "./ErroCampo.module.scss";

// mensagem de validação exibida embaixo do campo
const ErroCampo = ({ mensagem }: { mensagem?: string }) =>
    mensagem ? <span className={styles.erroCampo}>{mensagem}</span> : null;

export default ErroCampo;
