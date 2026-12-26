import { useEffect, useState } from "react";
import { api, mensagemDe } from "../services/api";
import { prepararDestinos, type Destino, type DestinoApi } from "./destinos";

// destinos é null enquanto a API não respondeu
export const useDestinos = () => {
    const [destinos, setDestinos] = useState<Destino[] | null>(null);
    const [erro, setErro] = useState("");

    useEffect(() => {
        api<DestinoApi[]>("/destinos")
            .then((lista) => setDestinos(prepararDestinos(lista)))
            .catch((falha) => setErro(mensagemDe(falha)));
    }, []);

    return { destinos, erro };
};
