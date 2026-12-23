import { Link } from "react-router-dom";
import { formatarPreco, type Destino } from "../../data/destinos";
import praia from "../../Pages/img/praia.svg";
import natureza from "../../Pages/img/natureza.svg";
import cidadeImg from "../../Pages/img/cidade.svg";
import historica from "../../Pages/img/historica.svg";
import serra from "../../Pages/img/serra.svg";
import canion from "../../Pages/img/canion.svg";
import inhotim from "../../Pages/img/inhotim.svg";
import zoologico from "../../Pages/img/zoologico.svg";
import parque from "../../Pages/img/parque.svg";
import fotoIbirapuera from "../img/Parque Ibirapuera.png";
import fotoIguacu from "../img/Cataratas do Iguaçu.png";
import fotoPaoDeAcucar from "../img/Pão Açúcar.png";
import fotoCopacabana from "../img/Praia Copacabana.png";
import fotoGramado from "../img/gramado.png";
import fotoPantanal from "../img/pantanal.png";
import fotoLencois from "../img/lencois maranhenses.png";
import fotoJeri from "../img/Jericoacoara.png";
import fotoOuroPreto from "../img/ouro preto.png";
import fotoTiradentes from "../img/tiradentes.png";
import fotoCapitolio from "../img/capitolio.png";
import fotoInhotim from "../img/inhotim.png";
import fotoZoologico from "../img/zoologico bh.png";
import fotoParque from "../img/parque municipal bh.png";
import fotoNoronha from "../img/fernando noronha.png";
import fotoCaboFrio from "../img/cabo frio.png";
import styles from "./CardPacote.module.scss";

const imagens: Record<string, string> = { praia, natureza, cidade: cidadeImg, historica, serra, canion, inhotim, zoologico, parque };

// Destinos com foto própria; os demais usam a ilustração do tipo
const fotos: Record<string, string> = {
    "Parque Ibirapuera": fotoIbirapuera,
    "Cataratas do Iguaçu": fotoIguacu,
    "Pão de Açúcar": fotoPaoDeAcucar,
    "Praia de Copacabana": fotoCopacabana,
    Gramado: fotoGramado,
    Pantanal: fotoPantanal,
    "Lençóis Maranhenses": fotoLencois,
    Jericoacoara: fotoJeri,
    "Ouro Preto": fotoOuroPreto,
    Tiradentes: fotoTiradentes,
    Capitólio: fotoCapitolio,
    Inhotim: fotoInhotim,
    "Zoológico de BH": fotoZoologico,
    "Parque Municipal": fotoParque,
    "Cabo Frio": fotoCaboFrio,
    "Fernando de Noronha": fotoNoronha,
};

const CardPacote = ({ local, cidade, uf, preco, dias, tipo, descricao }: Destino) => (
    <li className={styles.card}>
        <img
            src={fotos[local] ?? imagens[tipo]}
            alt=""
            loading="lazy"
            decoding="async"
        />
        <div className={styles.corpo}>
            <h2>{local}</h2>
            <p>{cidade} - {uf}</p>
            <p>{descricao}</p>
            <p>{dias === 1 ? "1 dia" : `${dias} dias e ${dias - 1} ${dias === 2 ? "noite" : "noites"}`}</p>
            <p>A partir de: <strong>{formatarPreco(preco)}</strong></p>
            <Link to={`/reserva?destino=${encodeURIComponent(local)}`}>Pedir orçamento</Link>
        </div>
    </li>
);

export default CardPacote;
