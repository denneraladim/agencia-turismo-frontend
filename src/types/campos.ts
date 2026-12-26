

import * as yup from "yup";

// regras de campos usadas em mais de um formulário

export const nomeCompleto = yup
    .string()
    .trim()
    .required("O nome completo é obrigatório.")
    .test("nome-completo", "Informe o nome e sobrenome.", (valor) => {
        const partes = (valor ?? "").split(/\s+/);
        return partes.length >= 2 && partes.every((parte) => parte.length >= 2);
    });

export const email = yup
    .string()
    .trim()
    .lowercase()
    .required("O e-mail é obrigatório.")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Informe um e-mail válido.");

export const telefone = yup
    .string()
    .required("O telefone é obrigatório.")
    .test("telefone-valido", "Telefone inválido.", (valor, contexto) => {
        const digitos = (valor ?? "").replace(/\D/g, "");
        const erro = (message: string) => contexto.createError({ message });

        if (digitos.length !== 10 && digitos.length !== 11) {
            return erro("Informe um número válido com DDD (10 dígitos para fixo ou 11 para celular).");
        }
        if (digitos.length === 10 && digitos.charAt(2) === "9") {
            return erro("Celular incompleto! Faltou o 9º dígito (ex: 31 9XXXXXXXX).");
        }
        if (digitos.length === 11 && digitos.charAt(2) !== "9") {
            return erro("Celular inválido! O 3º dígito (após o DDD) deve ser 9 (ex: 31 9XXXXXXXX).");
        }
        return true;
    });

// mesmos limites da API: de 8 a 72 caracteres (o bcrypt ignora o que passa de 72 bytes)
export const senhaNova = yup
    .string()
    .required("Informe a senha.")
    .min(8, "A senha precisa ter pelo menos 8 caracteres.")
    .test("senha-longa", "A senha é longa demais.", (valor) => new TextEncoder().encode(valor).length <= 72);

export const confirmacaoDe = (campo: string) =>
    yup.string().required("Confirme a senha.").oneOf([yup.ref(campo)], "As senhas são diferentes.");
