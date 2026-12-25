import { useId, useState, type InputHTMLAttributes } from "react";
import styles from "./CampoSenha.module.scss";

type CampoSenhaProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id"> & {
    rotulo: string;
};

// campo de senha com o botão de mostrar e ocultar, como na tela de login
const CampoSenha = ({ rotulo, ...atributos }: CampoSenhaProps) => {
    const id = useId();
    const [visivel, setVisivel] = useState(false);

    return (
        <div className={styles.campo}>
            <label htmlFor={id}>{rotulo}</label>
            <div className={styles.linha}>
                <input {...atributos} id={id} type={visivel ? "text" : "password"} />
                <button type="button" aria-pressed={visivel} onClick={() => setVisivel(!visivel)}>
                    {visivel ? "Ocultar" : "Mostrar"}
                </button>
            </div>
        </div>
    );
};

export default CampoSenha;
