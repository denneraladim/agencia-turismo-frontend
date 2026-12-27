// ícones de traço, no mesmo estilo usado no Ananias
const caminhos = {
    menu: "M3 6h18M3 12h18M3 18h18",
    fechar: "M6 6l12 12M18 6L6 18",
    home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
    sobre: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.5v.01",
    destinos: "M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21zM12 7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",
    orcamento: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6",
    contatos: "M3 5h18v14H3zM3 7l9 6 9-6",
    privacidade: "M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z",
    pedidos: "M9 3h6v4H9zM9 5H5v16h14V5h-4M9 12h6M9 16h6",
    editar: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    usuarios: "M9 4a4 4 0 100 8 4 4 0 000-8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 8M18 15c2.5.8 4 2.8 4 6",
    senha: "M6 11h12v10H6zM8 11V8a4 4 0 018 0v3M12 15v2",
    entrar: "M14 4h6v16h-6M3 12h12M11 8l4 4-4 4",
    sair: "M10 4H4v16h6M9 12h12M17 8l4 4-4 4",
};

export type NomeIcone = keyof typeof caminhos;

const Icone = ({ nome }: { nome: NomeIcone }) => (
    <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d={caminhos[nome]} />
    </svg>
);

export default Icone;
