

import { useEffect, useState } from "react";

import styles from "../Usuarios/Usuarios.module.scss";
import type { Pedido } from "../../data/pedidos";
import { api, mensagemDe } from "../../services/api";
import { useAuth } from "../../contexts/auth";
import TourGuiado from "../../Components/TourGuiado";
import { pedidosTour } from "../../tours/pedidosTour";

const formatarData = (iso: string) =>
    new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

const Pedidos = () => {
    const admin = useAuth().usuario?.funcao === "Admin";
    const [excluindo, setExcluindo] = useState<Pedido | null>(null);
    const [pedidos, setPedidos] = useState<Pedido[] | null>(null);
    const [filtro, setFiltro] = useState("todos");
    const [erro, setErro] = useState("");

    useEffect(() => {
        api<Pedido[]>("/pedidos")
            .then(setPedidos)
            .catch((falha) => setErro(mensagemDe(falha)));
    }, []);

    const atender = async (id: number) => {
        setErro("");
        try {
            const salvo = await api<Pedido>(`/pedidos/${id}/atendido`, "PUT");
            setPedidos((atuais) => atuais && atuais.map((p) => (p.id === id ? salvo : p)));
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    };

    const excluir = async () => {
        if (!excluindo) return;
        const { id } = excluindo;
        setExcluindo(null);
        setErro("");
        try {
            await api(`/pedidos/${id}`, "DELETE");
            setPedidos((atuais) => atuais && atuais.filter((p) => p.id !== id));
        } catch (falha) {
            setErro(mensagemDe(falha));
        }
    };

    const visiveis = pedidos?.filter((p) => filtro === "todos" || p.atendido === (filtro === "atendidos"));

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-pedidos">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-pedidos">Pedidos Recebidos</h1>
                        <p>Pedidos de orçamento enviados pelo site (demonstração).</p>
                    </div>
                    <TourGuiado passos={pedidosTour} />
                    <label data-tour="pedidos-filtro">
                        Situação{" "}
                        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
                            <option value="todos">Todos</option>
                            <option value="novos">Novos</option>
                            <option value="atendidos">Atendidos</option>
                        </select>
                    </label>
                </div>

                {erro && <p className={styles.erro} role="alert">{erro}</p>}
                {visiveis?.length === 0 && <p>Nenhum pedido nesta situação.</p>}

                {!!visiveis?.length && (
                    <table data-tour="pedidos-lista">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Nome</th>
                                <th>Telefone</th>
                                <th>Destino</th>
                                <th>Situação</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visiveis.map((p) => (
                                <tr key={p.id}>
                                    <td data-titulo="Data">{formatarData(p.data)}</td>
                                    <td data-titulo="Nome" className={styles.palavraInteira}>{p.nome}</td>
                                    <td data-titulo="Telefone" className={styles.semQuebra}>{p.telefone}</td>
                                    <td data-titulo="Destino" className={styles.palavraInteira}>{p.destino}</td>
                                    <td data-titulo="Situação">{p.atendido ? "Atendido" : "Novo"}</td>
                                    <td className={`${styles.acoes} ${styles.semQuebra}`}>
                                        {!p.atendido && (
                                            <button type="button" onClick={() => atender(p.id)}>Marcar como atendido</button>
                                        )}
                                        {admin && p.excluivel && (
                                            <button type="button" className={styles.perigo} onClick={() => setExcluindo(p)}>
                                                Excluir
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {excluindo && (
                <div className={styles.fundo}>
                    <div className={styles.janela} role="alertdialog" aria-modal="true" aria-labelledby="titulo-exclusao">
                        <h2 id="titulo-exclusao">Confirmar exclusão</h2>
                        <p>Tem certeza que deseja excluir o pedido de <strong>{excluindo.nome}</strong>?</p>
                        <div className={styles.botoes}>
                            <button type="button" onClick={() => setExcluindo(null)} autoFocus>Cancelar</button>
                            <button type="button" className={styles.perigo} onClick={excluir}>Excluir</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Pedidos;
