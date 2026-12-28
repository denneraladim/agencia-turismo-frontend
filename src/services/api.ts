const URL_API = "/api";

export const SESSAO_EXPIRADA = "agencia:sessao-expirada";

const SEM_CONEXAO = "Não foi possível conectar à API. Confira se ela está ligada.";
export class ErroConexao extends Error {}

export const TEMPO_LIMITE = 90_000;
const DEMOROU = "O servidor demorou a responder. Confira se a ação foi concluída antes de tentar de novo.";

export const acordarServidor = () => {
    fetch(URL_API + "/destinos", { signal: AbortSignal.timeout(TEMPO_LIMITE) }).catch(() => {});
};

export const api = async <T>(caminho: string, metodo = "GET", corpo?: unknown): Promise<T> => {
    let resposta: Response;

    try {
        resposta = await fetch(URL_API + caminho, {
            method: metodo,
            headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
            body: corpo === undefined ? undefined : JSON.stringify(corpo),
            signal: AbortSignal.timeout(TEMPO_LIMITE),
        });
    } catch (falha) {
        const demorou = (falha as Error | undefined)?.name === "TimeoutError";
        throw new ErroConexao(demorou ? DEMOROU : SEM_CONEXAO);
    }

    if ([502, 503, 504].includes(resposta.status)) throw new ErroConexao(SEM_CONEXAO);

    const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        if (resposta.status === 401 && caminho !== "/usuarios/me") window.dispatchEvent(new Event(SESSAO_EXPIRADA));
        throw new Error(dados?.error ?? dados?.erro ?? dados?.message ?? "Não foi possível concluir a operação.");
    }

    return dados as T;
};

export const mensagemDe = (erro: unknown) =>
    erro instanceof Error ? erro.message : "Não foi possível concluir a operação.";
