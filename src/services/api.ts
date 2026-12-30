const URL_API = "/api";

export const SESSAO_EXPIRADA = "agencia:sessao-expirada";

const SEM_CONEXAO = "Não foi possível conectar à API. Confira se ela está ligada.";
export class ErroConexao extends Error {}

export const TEMPO_LIMITE = 90_000;
const DEMOROU = "O servidor demorou a responder. Confira se a ação foi concluída antes de tentar de novo.";

// AbortSignal.timeout não existe antes do Safari 16 (iPhones com iOS 15).
const sinalComLimite = () => {
    const controle = new AbortController();
    setTimeout(() => controle.abort(), TEMPO_LIMITE);
    return controle.signal;
};

export const acordarServidor = () => {
    fetch(URL_API + "/destinos", { signal: sinalComLimite() }).catch(() => {});
};

export const api = async <T>(caminho: string, metodo = "GET", corpo?: unknown): Promise<T> => {
    let resposta: Response;
    const sinal = sinalComLimite();

    try {
        resposta = await fetch(URL_API + caminho, {
            method: metodo,
            headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
            body: corpo === undefined ? undefined : JSON.stringify(corpo),
            signal: sinal,
        });
    } catch {
        throw new ErroConexao(sinal.aborted ? DEMOROU : SEM_CONEXAO);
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
