// Comunicação com a agencia-turismo-api
// Mesmo endereço do site: o Vite (no computador) e a Vercel (publicado) repassam
// para a API. Assim o cookie da sessão não é de terceiros.
const URL_API = "/api";

// avisa o AuthProvider quando a API deixa de aceitar a sessão
export const SESSAO_EXPIRADA = "agencia:sessao-expirada";

const SEM_CONEXAO = "Não foi possível conectar à API. Confira se ela está ligada.";
// a API não respondeu: vale a pena tentar de novo
export class ErroConexao extends Error {}

// O Render leva cerca de um minuto para ligar e segura o pedido enquanto isso:
// o limite fica acima desse tempo, só para a tela não esperar para sempre.
export const TEMPO_LIMITE = 90_000;
const DEMOROU = "O servidor demorou a responder. Confira se a ação foi concluída antes de tentar de novo.";

// No plano gratuito o Render desliga a API quando ela fica sem uso. Este pedido
// já começa a religar assim que o site abre.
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

    // respostas de quando o servidor ainda está ligando
    if ([502, 503, 504].includes(resposta.status)) throw new ErroConexao(SEM_CONEXAO);

    const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        // em /usuarios/me o 401 só quer dizer que ninguém entrou ainda
        if (resposta.status === 401 && caminho !== "/usuarios/me") window.dispatchEvent(new Event(SESSAO_EXPIRADA));
        throw new Error(dados?.error ?? dados?.erro ?? dados?.message ?? "Não foi possível concluir a operação.");
    }

    return dados as T;
};

export const mensagemDe = (erro: unknown) =>
    erro instanceof Error ? erro.message : "Não foi possível concluir a operação.";
