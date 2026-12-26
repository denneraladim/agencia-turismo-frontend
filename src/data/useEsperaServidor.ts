import { useEffect, useRef, useState } from "react";
import { api, ErroConexao } from "../services/api";
import { DEMORA, INTERVALO, TENTATIVAS } from "./useDestinos";

// Espera a API responder antes de enviar um formulário, para o envio ser feito uma vez só.
export const useEsperaServidor = () => {
    const [acordando, setAcordando] = useState(false);
    const naTela = useRef(true);

    useEffect(() => {
        naTela.current = true;
        return () => {
            naTela.current = false;
        };
    }, []);

    // devolve false se a pessoa saiu da página durante a espera
    const esperarServidor = async () => {
        const demora = setTimeout(() => setAcordando(true), DEMORA);
        try {
            for (let tentativa = 1; naTela.current; tentativa++) {
                try {
                    await api("/health");
                    break;
                } catch (falha) {
                    if (!(falha instanceof ErroConexao) || tentativa >= TENTATIVAS) throw falha;
                    setAcordando(true);
                    await new Promise((continuar) => setTimeout(continuar, INTERVALO));
                }
            }
            return naTela.current;
        } finally {
            clearTimeout(demora);
            setAcordando(false);
        }
    };

    return { acordando, esperarServidor };
};
