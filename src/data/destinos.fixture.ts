// destinos de mentira, no formato da API, usados nos testes
import { vi } from "vitest";
import type { DestinoApi } from "./destinos";

const base = { cidade: "Cidade", uf: "MG", preco: 100, dias: 3, descricao: "Texto", passeios: ["Passeio"], ativo: true };

export const destinosApi: DestinoApi[] = [
    { ...base, id: 1, nome: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70, dias: 1 },
    { ...base, id: 2, nome: "Capitólio", cidade: "Capitólio", passeios: ["Passeio de lancha pelos cânions"] },
    { ...base, id: 3, nome: "Pantanal", dias: 4 },
    { ...base, id: 4, nome: "Gramado" },
    { ...base, id: 5, nome: "Destino desativado", ativo: false },
];

// GET /destinos devolve a lista; o resto responde 201
export const simularApi = () =>
    vi.stubGlobal("fetch", vi.fn((url: string) => Promise.resolve(
        url.endsWith("/destinos")
            ? new Response(JSON.stringify(destinosApi))
            : new Response("{}", { status: 201 }),
    )));
