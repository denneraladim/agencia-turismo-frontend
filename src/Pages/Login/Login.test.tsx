import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./index";
import Usuarios from "../Usuarios";
import AuthProvider from "../../contexts/AuthProvider";
import RotaPrivada from "../../Routes/PrivateRoutes.";
import { Role } from "../../types/roles";
import { CHAVE_TOKEN } from "../../services/api";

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
    if (url.endsWith("/login/demo")) return responder({ token: "token-1", user: usuarios[0] });
    if (url.endsWith("/login")) {
        const { email, senha } = JSON.parse(String(opcoes.body));
        const user = usuarios.find((u) => u.email === email);
        return user && senha === acessoDemo.senha
            ? responder({ token: `token-${user.id}`, user })
            : responder({ erro: "E-mail ou senha inválidos." }, 401);
    }
    return responder(url.endsWith("/usuarios/me") ? usuarios[0] : usuarios);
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

    it("o Admin logado vê na página de usuários a lista da API", async () => {
        sessionStorage.setItem(CHAVE_TOKEN, "token-1");
        abrir("/usuarios");
        expect(await screen.findByRole("heading", { name: "Gerenciamento de Usuários" })).toBeInTheDocument();
        expect(await screen.findByText("Ana Souza")).toBeInTheDocument();
    });
});
