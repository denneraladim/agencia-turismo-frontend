

import * as yup from "yup";
import { confirmacaoDe, email, nomeCompleto, senhaNova } from "./campos";

export const schemaLogin = yup.object({
    email,
    senha: yup.string().required("Informe a senha."),
});

export type LoginFormData = yup.InferType<typeof schemaLogin>;

export const defaultValuesLogin: LoginFormData = {
    email: "",
    senha: "",
};

export const schemaCadastro = yup.object({
    nome: nomeCompleto,
    email,
    confirmarEmail: yup
        .string()
        .trim()
        .lowercase()
        .required("Confirme o e-mail.")
        .oneOf([yup.ref("email")], "Os e-mails são diferentes."),
    senha: senhaNova,
    confirmarSenha: confirmacaoDe("senha"),
});

export type CadastroFormData = yup.InferType<typeof schemaCadastro>;

export const defaultValuesCadastro: CadastroFormData = {
    nome: "",
    email: "",
    confirmarEmail: "",
    senha: "",
    confirmarSenha: "",
};

export const schemaAlterarSenha = yup.object({
    senhaAtual: yup.string().required("Informe a senha atual."),
    novaSenha: senhaNova,
    confirmacao: confirmacaoDe("novaSenha"),
});

export type AlterarSenhaFormData = yup.InferType<typeof schemaAlterarSenha>;

export const defaultValuesAlterarSenha: AlterarSenhaFormData = {
    senhaAtual: "",
    novaSenha: "",
    confirmacao: "",
};

export const schemaRecuperarSenha = yup.object({ email });

export type RecuperarSenhaFormData = yup.InferType<typeof schemaRecuperarSenha>;

export const defaultValuesRecuperarSenha: RecuperarSenhaFormData = {
    email: "",
};

export const schemaRedefinirSenha = yup.object({
    senha: senhaNova,
    confirmacao: confirmacaoDe("senha"),
});

export type RedefinirSenhaFormData = yup.InferType<typeof schemaRedefinirSenha>;

export const defaultValuesRedefinirSenha: RedefinirSenhaFormData = {
    senha: "",
    confirmacao: "",
};
