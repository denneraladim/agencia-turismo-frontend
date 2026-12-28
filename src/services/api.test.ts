import { afterEach, describe, expect, it, vi } from "vitest";
import { api, ErroConexao } from "./api";

afterEach(() => vi.unstubAllGlobals());

describe("api", () => {
    it("envia o pedido com limite de tempo", async () => {
        const buscar = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
        vi.stubGlobal("fetch", buscar);

        await api("/destinos");

        expect(buscar.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
    });

    it("avisa quando o servidor demora demais", async () => {
        vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("tempo esgotado", "TimeoutError")));

        const falha = (await api("/pedidos", "POST", {}).catch((erro: unknown) => erro)) as Error;

        expect(falha).toBeInstanceOf(ErroConexao);
        expect(falha.message).toContain("demorou a responder");
    });
});
