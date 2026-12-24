import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Login from "./index";
import Usuarios from "../Usuarios";
import AuthProvider from "../../contexts/AuthProvider";
import RotaPrivada from "../../Routes/PrivateRoutes.";
import { Role } from "../../types/roles";
import { acessoDemo } from "../../data/usuarios";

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
    fireEvent.change(screen.getByLabelText("Senha."), { target: { value: senha } });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));
};

describe("Login", () => {
    afterEach(() => sessionStorage.clear());

    it("sem login, a página de usuários leva para o login", () => {
        abrir("/usuarios");
        expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
    });

    it("mostra erro com a senha errada", () => {
        abrir("/login");
        entrar("errada");
        expect(screen.getByRole("alert")).toHaveTextContent("E-mail ou senha incorretos.");
    });

    it("atendente entra com a mesma senha, mas não acessa a página de usuários", () => {
        abrir("/login");
        entrar(acessoDemo.senha, "ana.souza@agencia.exemplo");
        expect(screen.queryByRole("button", { name: "Entrar" })).not.toBeInTheDocument();
        abrir("/usuarios");
        expect(screen.getByRole("heading", { name: "Acesso Negado" })).toBeInTheDocument();
    });

    it("com o acesso de demonstração abre a página de usuários", () => {
        abrir("/login");
        entrar(acessoDemo.senha);
        expect(screen.getByRole("heading", { name: "Gerenciamento de Usuários" })).toBeInTheDocument();
    });
});
