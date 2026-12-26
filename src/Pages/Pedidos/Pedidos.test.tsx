import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Pedidos from "./index";

const pedido = { id: 1, nome: "Maria Exemplo", telefone: "•••••-1234", destino: "Gramado", data: "2026-12-26T14:10:00Z", atendido: false };

describe("Pedidos", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("lista os pedidos da API e marca como atendido", async () => {
        vi.stubGlobal("fetch", vi.fn((url: string) =>
            Promise.resolve(new Response(JSON.stringify(url.endsWith("/atendido") ? { ...pedido, atendido: true } : [pedido]))),
        ));
        render(<Pedidos />);

        fireEvent.click(await screen.findByRole("button", { name: "Marcar como atendido" }));
        expect(await screen.findByRole("cell", { name: "Atendido" })).toBeInTheDocument();
        expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/\/pedidos\/1\/atendido$/), expect.objectContaining({ method: "PUT" }));
    });
});
