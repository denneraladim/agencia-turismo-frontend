import * as yup from "yup";

// mesmos limites da API
const obrigatorio = (mensagem: string, max: number) =>
    yup.string().trim().required(mensagem).max(max, `Use no máximo ${max} caracteres.`);

const inteiro = (mensagem: string, min: number, max: number) =>
    yup.number().typeError(mensagem).required(mensagem).integer("Use um número inteiro.").min(min, mensagem).max(max, mensagem);

// no formulário, cada linha é um passeio
export const separarPasseios = (texto: string) => texto.split("\n").map((p) => p.trim()).filter(Boolean);

export const schemaDestino = yup.object({
    nome: obrigatorio("Informe o nome do destino.", 255),
    cidade: obrigatorio("Informe a cidade.", 100),
    uf: yup.string().trim().uppercase().required("Informe o estado.").matches(/^[A-Z]{2}$/, "Use a sigla do estado, como MG."),
    preco: inteiro("Informe o preço em reais, sem centavos (até 1.000.000).", 0, 1000000),
    dias: inteiro("Informe a duração, de 1 a 60 dias.", 1, 60),
    descricao: yup.string().trim().default("").max(1000, "Use no máximo 1000 caracteres."),
    passeios: yup
        .string()
        .default("")
        .test("passeios", "Até 20 passeios, com no máximo 200 caracteres cada.", (texto) => {
            const lista = separarPasseios(texto ?? "");
            return lista.length <= 20 && lista.every((p) => p.length <= 200);
        }),
    ativo: yup.boolean().required(),
});

export type DestinoFormulario = yup.InferType<typeof schemaDestino>;
