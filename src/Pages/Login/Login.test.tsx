import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./index";
import Usuarios from "../Usuarios";
import AuthProvider from "../../contexts/AuthProvider";
import RotaPrivada from "../../Routes/PrivateRoutes.";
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

const apiFalsa = (url: string, opcoes: RequestInit = {}) => {
    if (url.endsWith("/login")) {
        const { email, senha } = JSON.parse(String(opcoes.body));
        const user = usuarios.find((u) => u.email === email);
        return user && senha === acessoDemo.senha
            ? responder({ token: `token-${user.id}`, user })
            : responder({ erro: "E-mail ou senha inválidos." }, 401);
    }
    return responder(usuarios);
};

describe("Login", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn(apiFalsa));
    });

    afterEach(() => {
        sessionStorage.clear();
        vi.unstubAllGlobals();
    });

    it("sem login, a página de usuários leva para o login", () => {
        abrir("/usuarios");
        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
    });

    it("mostra o erro da API com a senha errada", async () => {
        abrir("/login");
        entrar("errada");
        expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou senha inválidos.");
    });

    it("atendente entra, mas não acessa a página de usuários", async () => {
        abrir("/login");
        entrar(acessoDemo.senha, "ana.souza@agencia.exemplo");
        expect(await screen.findByText("Home")).toBeInTheDocument();
    });

    it("com o acesso de demonstração abre a página de usuários com a lista da API", async () => {
        abrir("/login");
        entrar(acessoDemo.senha);
        expect(await screen.findByRole("heading", { name: "Gerenciamento de Usuários" })).toBeInTheDocument();
        expect(await screen.findByText("Ana Souza")).toBeInTheDocument();
    });
});
