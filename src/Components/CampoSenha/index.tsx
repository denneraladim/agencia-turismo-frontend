import { useId, useState, type ComponentProps } from "react";
import ErroCampo from "../ErroCampo";
import styles from "./CampoSenha.module.scss";

type CampoSenhaProps = Omit<ComponentProps<"input">, "type" | "id"> & {
    rotulo: string;
    erro?: string;
};

// campo de senha com o botão (olho) de mostrar e ocultar ao lado
const CampoSenha = ({ rotulo, erro, ...atributos }: CampoSenhaProps) => {
    const id = useId();
    const [visivel, setVisivel] = useState(false);

    return (
        <div className={styles.campo}>
            <label htmlFor={id}>{rotulo}</label>
            <div className={styles.linha}>
                <input {...atributos} id={id} type={visivel ? "text" : "password"} aria-invalid={Boolean(erro)} />
                <button type="button" aria-label={visivel ? "Ocultar senha" : "Mostrar senha"} onClick={() => setVisivel(!visivel)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                        {visivel && <path d="M4 4l16 16" />}
                    </svg>
                </button>
            </div>
            <ErroCampo mensagem={erro} />
        </div>
    );
};

export default CampoSenha;
