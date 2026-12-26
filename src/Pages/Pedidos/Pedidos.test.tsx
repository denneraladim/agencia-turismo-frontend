import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Pedidos from "./index";
import { AuthContext } from "../../contexts/auth";

const pedido = { id: 1, nome: "Maria Exemplo", telefone: "•••••-1234", destino: "Gramado", data: "2026-12-26T14:10:00Z", atendido: false, excluivel: true };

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

    const comoUsuario = (funcao: "Admin" | "Atendente", excluivel: boolean) => {
        vi.stubGlobal("fetch", vi.fn((_url: string, opcoes: RequestInit) =>
            Promise.resolve(opcoes.method === "DELETE"
                ? new Response(null, { status: 204 })
                : new Response(JSON.stringify([{ ...pedido, excluivel }]))),
        ));
        const usuario = { id: 3, nome: "Pessoa", email: "p@agencia.exemplo", funcao };
        render(
            <AuthContext.Provider value={{ usuario, carregando: false, entrar: vi.fn(), entrarDemo: vi.fn(), sair: vi.fn() }}>
                <Pedidos />
            </AuthContext.Provider>,
        );
        return screen.findByRole("cell", { name: "Maria Exemplo" });
    };

    it("o Admin exclui um pedido depois de confirmar", async () => {
        await comoUsuario("Admin", true);

        fireEvent.click(screen.getByRole("button", { name: "Excluir" }));
        fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Excluir" }));

        await waitFor(() => expect(screen.queryByRole("cell", { name: "Maria Exemplo" })).not.toBeInTheDocument());
        expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/\/pedidos\/1$/), expect.objectContaining({ method: "DELETE" }));
    });

    it.each([
        ["Atendente", true],
        ["Admin", false],
    ] as const)("sem botão de excluir para %s quando excluivel é %s", async (funcao, excluivel) => {
        await comoUsuario(funcao, excluivel);

        expect(screen.queryByRole("button", { name: "Excluir" })).not.toBeInTheDocument();
    });
});
