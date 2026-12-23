
import styles from "./FeedbackModal.module.scss";

interface FeedbackModalProps {
    titulo: string;
    mensagem: string;
    onClose: () => void;
}

const FeedbackModal = ({ titulo, mensagem, onClose }: FeedbackModalProps) => (
    <div className={styles.overlay} onClick={onClose} onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div
            className={styles.janela}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal"
            onClick={(e) => e.stopPropagation()}
        >
            <div className={styles.topo}>
                <h2 id="titulo-modal">{titulo}</h2>
                <button type="button" aria-label="Fechar" onClick={onClose}>&times;</button>
            </div>
            <div className={styles.corpo}>
                <span className={styles.icone} aria-hidden="true">✓</span>
                <p>{mensagem}</p>
                <button type="button" className={styles.ok} onClick={onClose} autoFocus>OK</button>
            </div>
        </div>
    </div>
);

export default FeedbackModal;
