import { useState } from "react";
import { Joyride, type Step } from "react-joyride";
import styles from "./TourGuiado.module.scss";

const TourGuiado = ({ passos, rotulo = "Como funciona esta tela" }: { passos: Step[]; rotulo?: string }) => {
    const [ativos, setAtivos] = useState<Step[] | null>(null);

    const iniciar = () => setAtivos(passos.filter(({ target }) => document.querySelector(String(target))));

    return (
        <>
            <button type="button" className={styles.botao} onClick={iniciar}>{rotulo}</button>

            {ativos && (
                <Joyride
                    steps={ativos}
                    run
                    continuous
                    scrollToFirstStep
                    onEvent={({ type, action }) => {
                        if (type === "tour:end" || action === "close") setAtivos(null);
                    }}
                    options={{
                        primaryColor: "#1E3259",
                        buttons: ["back", "close", "primary"],
                        closeButtonAction: "skip",
                        overlayClickAction: false,
                        skipBeacon: true,
                        showProgress: true,
                        zIndex: 200,
                    }}
                    locale={{
                        back: "Anterior",
                        close: "Fechar",
                        last: "Concluir",
                        next: "Próximo",
                        nextWithProgress: "Próximo ({current} de {total})",
                    }}
                />
            )}
        </>
    );
};

export default TourGuiado;
