
import styles from "./Banner.module.scss";

interface BannerProps {
    titulo: string;
    subtitulo?: string;
}

const Banner = ({ titulo, subtitulo }: BannerProps) => (
    <div className={styles.banner}>
        <h1>{titulo}</h1>
        {subtitulo && <p>{subtitulo}</p>}
    </div>
);

export default Banner;
