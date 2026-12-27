import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./index";
import RedefinirSenha from "../RedefinirSenha";
import Usuarios from "../Usuarios";
import AuthProvider from "../../contexts/AuthProvider";
import RotaPrivada from "../../Routes/PrivateRoutes";
import { Role } from "../../types/roles";

// acesso usado só pela API de mentira
const acessoDemo = { email: "admin@agencia.exemplo", senha: "demo123" };

const abrir = (endereco: string) =>
    render(
        <AuthProvider>
            <MemoryRouter initialEntries={[endereco]}>
                <Routes>
                    <Route path="/" element={<p>Home</p>} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/redefinir-senha" element={<RedefinirSenha />} />
                    <Route path="/usuarios" element={<RotaPrivada allowedRoles={[Role.Admin]}><Usuarios /></RotaPrivada>} />
                </Routes>
            </MemoryRouter>
        </AuthProvider>
    );

const entrar = (senha: string, email = acessoDemo.email) => {
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: email } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: senha } });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));
};

// API de mentira: os testes não dependem do servidor ligado
const usuarios = [
    { id: 1, nome: "Administrador Demo", email: acessoDemo.email, role: Role.Admin },
    { id: 2, nome: "Ana Souza", email: "ana.souza@agencia.exemplo", role: Role.Atendente },
];

const responder = (corpo: unknown, status = 200) =>
    Promise.resolve(new Response(JSON.stringify(corpo), { status }));

// faz o papel do cookie, que o site não enxerga
let logado = false;
const entrou = (user: (typeof usuarios)[number]) => {
    logado = true;
    return responder({ user });
};

const apiFalsa = (url: string, opcoes: RequestInit = {}) => {
    if (url.endsWith("/login/demo")) return entrou(usuarios[0]);
    if (url.endsWith("/usuarios/me")) return logado ? responder(usuarios[0]) : responder({ message: "Token ausente" }, 401);
    if (url.endsWith("/login")) {
        const { email, senha } = JSON.parse(String(opcoes.body));
        const user = usuarios.find((u) => u.email === email);
        return user && senha === acessoDemo.senha
            ? entrou(user)
            : responder({ erro: "E-mail ou senha inválidos." }, 401);
    }
    return responder(usuarios);
};

describe("Login", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn(apiFalsa));
    });

    afterEach(() => {
        logado = false;
        vi.unstubAllGlobals();
    });

    it("sem login, a página de usuários leva para o login", async () => {
        abrir("/usuarios");
        expect(await screen.findByRole("button", { name: "Entrar" })).toBeInTheDocument();
    });

    it("mostra o erro da API com a senha errada", async () => {
        abrir("/login");
        entrar("errada");
        expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou senha inválidos.");
    });

    it.each([acessoDemo.email, "ana.souza@agencia.exemplo"])("depois de entrar, %s vai para a Home", async (email) => {
        abrir("/login");
        entrar(acessoDemo.senha, email);
        expect(await screen.findByText("Home")).toBeInTheDocument();
    });

    it("o botão de demonstração entra sem digitar e-mail e senha", async () => {
        abrir("/login");
        fireEvent.click(screen.getByRole("button", { name: "Entrar como Admin (demonstração)" }));
        expect(await screen.findByText("Home")).toBeInTheDocument();
    });

    it("depois de entrar, o site não guarda o token no navegador", async () => {
        abrir("/login");
        entrar(acessoDemo.senha);
        expect(await screen.findByText("Home")).toBeInTheDocument();
        expect(sessionStorage.length + localStorage.length).toBe(0);
    });

    it("espera o servidor acordar e envia o login uma vez só", async () => {
        vi.useFakeTimers();
        // só a primeira conferência do servidor o encontra desligado
        let dormindo = true;
        const busca = vi.fn((url: string, opcoes?: RequestInit) => {
            if (!url.endsWith("/health") || !dormindo) return apiFalsa(url, opcoes);
            dormindo = false;
            return Promise.reject(new TypeError("sem conexão"));
        });
        vi.stubGlobal("fetch", busca);
        abrir("/login");
        entrar(acessoDemo.senha);

        await act(() => vi.advanceTimersByTimeAsync(0));
        expect(screen.getByRole("status")).toHaveTextContent("Acordando o servidor");
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();

        await act(() => vi.advanceTimersByTimeAsync(5000));
        expect(screen.getByText("Home")).toBeInTheDocument();
        expect(busca.mock.calls.filter(([url]) => url.endsWith("/login"))).toHaveLength(1);
        vi.useRealTimers();
    });

    it("o link de redefinição envia o código e a nova senha para a API", async () => {
        abrir("/redefinir-senha#abc123");
        fireEvent.change(screen.getByLabelText("Nova senha"), { target: { value: "senha-nova-1" } });
        fireEvent.change(screen.getByLabelText("Confirmar senha"), { target: { value: "senha-nova-1" } });
        fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
        expect(await screen.findByRole("status")).toHaveTextContent("Senha redefinida.");
        expect(fetch).toHaveBeenCalledWith(
            expect.stringMatching(/\/senha\/redefinir$/),
            expect.objectContaining({ body: JSON.stringify({ codigo: "abc123", novaSenha: "senha-nova-1" }) }),
        );
    });

    it("o Admin logado vê na página de usuários a lista da API", async () => {
        logado = true;
        abrir("/usuarios");
        expect(await screen.findByRole("heading", { name: "Gerenciamento de Usuários" })).toBeInTheDocument();
        expect(await screen.findByText("Ana Souza")).toBeInTheDocument();
    });
});
