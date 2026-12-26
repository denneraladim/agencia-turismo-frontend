// Comunicação com a agencia-turismo-api
const URL_API = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export const CHAVE_TOKEN = "agencia:token";
// avisa o AuthProvider quando a API deixa de aceitar o token
export const SESSAO_EXPIRADA = "agencia:sessao-expirada";

const SEM_CONEXAO = "Não foi possível conectar à API. Confira se ela está ligada.";
// a API não respondeu: vale a pena tentar de novo
export class ErroConexao extends Error {}

// No plano gratuito o Render desliga a API quando ela fica sem uso. Este pedido
// já começa a religar assim que o site abre.
export const acordarServidor = () => {
    fetch(URL_API + "/destinos").catch(() => {});
};

export const api = async <T>(caminho: string, metodo = "GET", corpo?: unknown): Promise<T> => {
    const token = sessionStorage.getItem(CHAVE_TOKEN);
    let resposta: Response;

    try {
        resposta = await fetch(URL_API + caminho, {
            method: metodo,
            headers: {
                ...(corpo !== undefined && { "Content-Type": "application/json" }),
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: corpo === undefined ? undefined : JSON.stringify(corpo),
        });
    } catch {
        throw new ErroConexao(SEM_CONEXAO);
    }

    // respostas de quando o servidor ainda está ligando
    if ([502, 503, 504].includes(resposta.status)) throw new ErroConexao(SEM_CONEXAO);

    const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        if (resposta.status === 401 && token) window.dispatchEvent(new Event(SESSAO_EXPIRADA));
        throw new Error(dados?.error ?? dados?.erro ?? dados?.message ?? "Não foi possível concluir a operação.");
    }

    return dados as T;
};

export const mensagemDe = (erro: unknown) =>
    erro instanceof Error ? erro.message : "Não foi possível concluir a operação.";
