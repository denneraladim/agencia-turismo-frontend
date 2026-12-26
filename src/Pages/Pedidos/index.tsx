import { useEffect, useState } from "react";
// mesma aparência da página de usuários: cartão e tabela
import styles from "../Usuarios/Usuarios.module.scss";
import type { Pedido } from "../../data/pedidos";
import { api, mensagemDe } from "../../services/api";

const formatarData = (iso: string) =>
    new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

const Pedidos = () => {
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

    const visiveis = pedidos?.filter((p) => filtro === "todos" || p.atendido === (filtro === "atendidos"));

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-pedidos">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-pedidos">Pedidos Recebidos</h1>
                        <p>Pedidos de orçamento enviados pelo site (demonstração).</p>
                    </div>
                    <label>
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
                    <table>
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
                                    <td data-titulo="Nome">{p.nome}</td>
                                    <td data-titulo="Telefone">{p.telefone}</td>
                                    <td data-titulo="Destino">{p.destino}</td>
                                    <td data-titulo="Situação">{p.atendido ? "Atendido" : "Novo"}</td>
                                    <td className={styles.acoes}>
                                        {!p.atendido && (
                                            <button type="button" onClick={() => atender(p.id)}>Marcar como atendido</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </section>
    );
};

export default Pedidos;
