import * as yup from "yup";
import { email, nomeCompleto, senhaNova } from "./campos";

export const schemaUsuario = yup.object({
    nome: nomeCompleto,
    email,
    funcao: yup.string().oneOf(["Atendente", "Admin"] as const).required(),
    // a senha inicial só existe no cadastro de um usuário novo
    senhaInicial: yup.string().when("$novo", {
        is: true,
        then: () => senhaNova,
    }),
});

export type UsuarioFormData = yup.InferType<typeof schemaUsuario>;
