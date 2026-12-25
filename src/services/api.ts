// Comunicação com a agencia-turismo-api
const URL_API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const CHAVE_TOKEN = "agencia:token";
// avisa o AuthProvider quando a API deixa de aceitar o token
export const SESSAO_EXPIRADA = "agencia:sessao-expirada";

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
        throw new Error("Não foi possível conectar à API. Confira se ela está ligada.");
    }

    const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        if (resposta.status === 401 && token) window.dispatchEvent(new Event(SESSAO_EXPIRADA));
        throw new Error(dados?.error ?? dados?.erro ?? dados?.message ?? "Não foi possível concluir a operação.");
    }

    return dados as T;
};

export const mensagemDe = (erro: unknown) =>
    erro instanceof Error ? erro.message : "Não foi possível concluir a operação.";
