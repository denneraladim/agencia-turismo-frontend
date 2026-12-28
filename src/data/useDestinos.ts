import { useEffect, useState } from "react";
import { api, ErroConexao, mensagemDe } from "../services/api";
import { prepararDestinos, type Destino, type DestinoApi } from "./destinos";

export const TENTATIVAS = 18;
export const INTERVALO = 5000;
export const DEMORA = 4000;
export const AVISO_ACORDANDO = "Acordando o servidor, aguarde...";

export const useDestinos = () => {
    const [destinos, setDestinos] = useState<Destino[] | null>(null);
    const [erro, setErro] = useState("");
    const [acordando, setAcordando] = useState(false);

    useEffect(() => {
        let ativo = true;
        let espera: ReturnType<typeof setTimeout>;
        const demora = setTimeout(() => setAcordando(true), DEMORA);

        const buscar = async (tentativa: number) => {
            try {
                const lista = await api<DestinoApi[]>("/destinos");
                if (ativo) setDestinos(prepararDestinos(lista));
            } catch (falha) {
                if (!ativo) return;
                if (falha instanceof ErroConexao && tentativa < TENTATIVAS) {
                    setAcordando(true);
                    espera = setTimeout(() => buscar(tentativa + 1), INTERVALO);
                    return;
                }
                setErro(mensagemDe(falha));
            }
            clearTimeout(demora);
        };
        buscar(1);

        return () => {
            ativo = false;
            clearTimeout(demora);
            clearTimeout(espera);
        };
    }, []);

    return { destinos, erro, acordando };
};
