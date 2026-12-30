import { afterEach, describe, expect, it, vi } from "vitest";
import { acordarServidor, api, ErroConexao, TEMPO_LIMITE } from "./api";

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("api", () => {
    it("envia o pedido com limite de tempo", async () => {
        const buscar = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
        vi.stubGlobal("fetch", buscar);

        await api("/destinos");

        expect(buscar.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
    });

    it("avisa quando o servidor demora demais", async () => {
        vi.useFakeTimers();
        vi.stubGlobal("fetch", vi.fn((_url: string, { signal }: RequestInit) =>
            new Promise((_, rejeitar) => signal!.addEventListener("abort", () => rejeitar(new DOMException("cancelado", "AbortError"))))));

        const pedido = api("/pedidos", "POST", {}).catch((erro: unknown) => erro);
        await vi.advanceTimersByTimeAsync(TEMPO_LIMITE);
        const falha = (await pedido) as Error;

        expect(falha).toBeInstanceOf(ErroConexao);
        expect(falha.message).toContain("demorou a responder");
    });

    it("funciona em navegadores sem AbortSignal.timeout (iOS 15)", () => {
        vi.spyOn(AbortSignal, "timeout").mockImplementation(() => { throw new TypeError("não suportado"); });
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("[]")));

        expect(acordarServidor).not.toThrow();
    });
});
