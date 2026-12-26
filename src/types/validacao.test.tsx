import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Reserva from "../Pages/Reserva";
import FormularioUsuario from "../Pages/Usuarios/FormularioUsuario";
import { simularApi } from "../data/destinos.fixture";

describe("validação dos formulários", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("o orçamento aplica a máscara no telefone e não envia dados inválidos", async () => {
        simularApi();
        render(<MemoryRouter><Reserva /></MemoryRouter>);
        const telefone = screen.getByLabelText("Telefone");

        fireEvent.change(telefone, { target: { value: "3199999999" } });
        expect(telefone).toHaveValue("(31) 9999-9999");
        fireEvent.click(screen.getByRole("button", { name: "Pedir orçamento" }));

        expect(await screen.findByText("O nome é obrigatório.")).toBeInTheDocument();
        expect(screen.getByText(/Faltou o 9º dígito/)).toBeInTheDocument();
        expect(screen.getByText("Selecione o destino.")).toBeInTheDocument();
        expect(fetch).not.toHaveBeenCalledWith(expect.stringMatching(/\/pedidos$/), expect.anything());
    });

    it("o usuário novo exige nome completo, e-mail e senha inicial", async () => {
        vi.stubGlobal("fetch", vi.fn());
        const novo = { id: 0, nome: "Ana", email: "ana", funcao: "Atendente" as const };
        render(<FormularioUsuario usuario={novo} proprio={false} onSalvo={vi.fn()} onCancelar={vi.fn()} />);
        fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

        expect(await screen.findByText("Informe o nome e sobrenome.")).toBeInTheDocument();
        expect(screen.getByText("Informe um e-mail válido.")).toBeInTheDocument();
        expect(screen.getByText("Informe a senha.")).toBeInTheDocument();
        expect(fetch).not.toHaveBeenCalled();
    });

    it("quem edita a própria conta mantém o e-mail e a função desabilitados no envio", async () => {
        const eu = { id: 1, nome: "Ana Souza", email: "an***@agencia.exemplo", funcao: "Admin" as const };
        vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ ...eu, role: 1 }))));
        const onSalvo = vi.fn();
        render(<FormularioUsuario usuario={eu} proprio onSalvo={onSalvo} onCancelar={vi.fn()} />);
        fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

        await waitFor(() => expect(onSalvo).toHaveBeenCalled());
        const corpo = JSON.parse(String(vi.mocked(fetch).mock.calls[0][1]?.body));
        expect(corpo).toMatchObject({ nome: "Ana Souza", email: "an***@agencia.exemplo" });
        expect(corpo.role).toBeDefined();
    });
});
