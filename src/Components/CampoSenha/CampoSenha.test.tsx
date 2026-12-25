import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CampoSenha from "./index";

describe("CampoSenha", () => {
    it("mostra e oculta a senha", () => {
        render(<CampoSenha rotulo="Nova senha" />);
        const campo = screen.getByLabelText("Nova senha");
        expect(campo).toHaveAttribute("type", "password");

        fireEvent.click(screen.getByRole("button", { name: "Mostrar senha" }));
        expect(campo).toHaveAttribute("type", "text");

        fireEvent.click(screen.getByRole("button", { name: "Ocultar senha" }));
        expect(campo).toHaveAttribute("type", "password");
    });
});
