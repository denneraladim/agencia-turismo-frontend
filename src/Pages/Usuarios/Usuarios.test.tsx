import { render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import Usuarios from ".";
import { Role } from "../../types/roles";

afterEach(() => vi.unstubAllGlobals());

test("conta protegida não tem os botões de editar e excluir", async () => {
    const lista = [
        { id: 1, nome: "Ana Souza", email: "ana@agencia.exemplo", role: Role.Atendente, protegido: false },
        { id: 2, nome: "Visitante", email: "visitante@agencia.exemplo", role: Role.Atendente, protegido: true },
    ];
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(lista), { status: 200 })));
    render(<Usuarios />);

    const livre = (await screen.findByText("Ana Souza")).closest("tr")!;
    expect(within(livre).getByRole("button", { name: "Editar" })).toBeTruthy();
    expect(within(livre).getByRole("button", { name: "Excluir" })).toBeTruthy();

    const protegida = screen.getByText("Visitante").closest("tr")!;
    expect(within(protegida).queryByRole("button")).toBeNull();
    expect(within(protegida).getByText("Protegido")).toBeTruthy();
});
