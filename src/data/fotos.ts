import praia from "../Pages/img/praia.svg";
import natureza from "../Pages/img/natureza.svg";
import cidadeImg from "../Pages/img/cidade.svg";
import historica from "../Pages/img/historica.svg";
import serra from "../Pages/img/serra.svg";
import canion from "../Pages/img/canion.svg";
import inhotim from "../Pages/img/inhotim.svg";
import zoologico from "../Pages/img/zoologico.svg";
import parque from "../Pages/img/parque.svg";
import fotoIbirapuera from "../Components/img/Parque Ibirapuera.png";
import fotoIguacu from "../Components/img/Cataratas do Iguaçu.png";
import fotoPaoDeAcucar from "../Components/img/Pão Açúcar.png";
import fotoCopacabana from "../Components/img/Praia Copacabana.png";
import fotoGramado from "../Components/img/gramado.png";
import fotoPantanal from "../Components/img/pantanal.png";
import fotoLencois from "../Components/img/lencois maranhenses.png";
import fotoJeri from "../Components/img/Jericoacoara.png";
import fotoOuroPreto from "../Components/img/ouro preto.png";
import fotoTiradentes from "../Components/img/tiradentes.png";
import fotoCapitolio from "../Components/img/capitolio.png";
import fotoInhotim from "../Components/img/inhotim.png";
import fotoZoologico from "../Components/img/zoologico bh.png";
import fotoParque from "../Components/img/parque municipal bh.png";
import fotoNoronha from "../Components/img/fernando noronha.png";
import fotoCaboFrio from "../Components/img/cabo frio.png";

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

export const fotoDestino = (local: string, tipo: string) => fotos[local] ?? imagens[tipo];
