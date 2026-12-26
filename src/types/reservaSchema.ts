import * as yup from "yup";
import { telefone } from "./campos";

export const schemaReserva = yup.object({
    nome: yup.string().trim().required("O nome é obrigatório.").max(100, "Use no máximo 100 caracteres."),
    telefone,
    destino: yup.string().required("Selecione o destino."),
});

export type ReservaFormData = yup.InferType<typeof schemaReserva>;

export const defaultValuesReserva: ReservaFormData = {
    nome: "",
    telefone: "",
    destino: "",
};
