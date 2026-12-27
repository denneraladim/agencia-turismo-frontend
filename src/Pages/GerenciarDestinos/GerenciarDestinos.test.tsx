import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import GerenciarDestinos from "./index";

const gramado = { id: 1, nome: "Gramado", cidade: "Gramado", uf: "RS", preco: 110, dias: 4, descricao: "Serra Gaúcha", passeios: ["Lago Negro"], ativo: true };

const abrir = (editavel: boolean) => {
    vi.stubGlobal("fetch", vi.fn((url: string, opcoes: RequestInit) => {
        if (url.endsWith("/permissoes")) return Promise.resolve(new Response(JSON.stringify({ editavel })));
        if (opcoes.method === "POST") {
            return Promise.resolve(new Response(JSON.stringify({ ...JSON.parse(String(opcoes.body)), id: 2 }), { status: 201 }));
        }
        return Promise.resolve(new Response(JSON.stringify([gramado])));
    }));
    render(<GerenciarDestinos />);
    return screen.findByRole("cell", { name: "Gramado" });
};

const preencher = (rotulo: string, valor: string) =>
    fireEvent.change(screen.getByLabelText(rotulo), { target: { value: valor } });

describe("GerenciarDestinos", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("no site publicado o formulário é só uma simulação e não há exclusão", async () => {
        await abrir(false);
        expect(screen.queryByRole("button", { name: "Excluir" })).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Editar" }));
        fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

        expect(await screen.findByText("Simulação concluída!")).toBeInTheDocument();
        // só as duas buscas da abertura
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it("cadastra um destino e envia um passeio por linha", async () => {
        await abrir(true);

        fireEvent.click(screen.getByRole("button", { name: "+ Novo Destino" }));
        preencher("Nome do destino", "Paraty");
        preencher("Cidade", "Paraty");
        preencher("Estado (sigla)", "rj");
        preencher("Preço em reais", "900");
        preencher("Duração em dias", "3");
        preencher("Passeios (um por linha)", "Centro histórico\n\nPasseio de barco");
        fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Salvar" }));

        expect(await screen.findByRole("cell", { name: "Paraty" })).toBeInTheDocument();
        const envio = vi.mocked(fetch).mock.calls.find(([, o]) => o?.method === "POST")!;
        expect(JSON.parse(String(envio[1]!.body))).toMatchObject({ uf: "RJ", preco: 900, dias: 3, passeios: ["Centro histórico", "Passeio de barco"] });
    });

    it("não envia o formulário vazio", async () => {
        await abrir(true);

        fireEvent.click(screen.getByRole("button", { name: "+ Novo Destino" }));
        fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

        expect(await screen.findByText("Informe o nome do destino.")).toBeInTheDocument();
        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    });
});
