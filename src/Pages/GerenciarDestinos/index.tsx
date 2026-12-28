import { useEffect, useState } from "react";
import styles from "../Usuarios/Usuarios.module.scss";
import { formatarDuracao, formatarPreco, type DestinoApi } from "../../data/destinos";
import { api, mensagemDe } from "../../services/api";
import FeedbackModal from "../../Components/FeedbackModal";
import FormularioDestino from "./FormularioDestino";
import TourGuiado from "../../Components/TourGuiado";
import { gerenciarDestinosTour } from "../../tours/gerenciarDestinosTour";

const porNome = (a: DestinoApi, b: DestinoApi) => a.nome.localeCompare(b.nome, "pt-BR");

const GerenciarDestinos = () => {
    const [destinos, setDestinos] = useState<DestinoApi[]>([]);
    const [editavel, setEditavel] = useState<boolean | null>(null);
    const [erroLista, setErroLista] = useState("");
    const [editando, setEditando] = useState<DestinoApi | "novo" | null>(null);
    const [excluindo, setExcluindo] = useState<DestinoApi | null>(null);
    const [aviso, setAviso] = useState<{ titulo: string; mensagem: string } | null>(null);

    useEffect(() => {
        Promise.all([api<DestinoApi[]>("/destinos"), api<{ editavel: boolean }>("/destinos/permissoes")])
            .then(([lista, permissoes]) => {
                setDestinos([...lista].sort(porNome));
                setEditavel(permissoes.editavel);
            })
            .catch((falha) => setErroLista(mensagemDe(falha)));
    }, []);

    const salvo = (destino: DestinoApi) => {
        setDestinos([...destinos.filter((d) => d.id !== destino.id), destino].sort(porNome));
        setAviso(editando === "novo"
            ? { titulo: "Cadastro realizado!", mensagem: `Destino ${destino.nome} cadastrado com sucesso!` }
            : { titulo: "Atualização realizada!", mensagem: `Destino ${destino.nome} atualizado com sucesso!` });
        setEditando(null);
    };

    const simulado = () => {
        setAviso({ titulo: "Simulação concluída!", mensagem: "Os dados são válidos, mas nada foi gravado neste site de demonstração." });
        setEditando(null);
    };

    const excluir = async () => {
        if (!excluindo) return;
        const { id, nome } = excluindo;
        setExcluindo(null);
        setErroLista("");
        try {
            await api(`/destinos/${id}`, "DELETE");
            setDestinos(destinos.filter((d) => d.id !== id));
            setAviso({ titulo: "Exclusão realizada!", mensagem: `Destino ${nome} excluído com sucesso!` });
        } catch (falha) {
            setErroLista(mensagemDe(falha));
        }
    };

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-destinos">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-destinos">Gerenciamento de Destinos</h1>
                        <p>
                            {editavel === false
                                ? "Neste site de demonstração, você pode testar o formulário, mas nada é gravado."
                                : "Cadastre e altere os destinos mostrados no site. A foto é incluída pelo código; sem ela, o card aparece só com o texto."}
                        </p>
                    </div>
                    <TourGuiado passos={gerenciarDestinosTour} />
                    {editavel !== null && (
                        <button type="button" data-tour="destinos-novo" className={styles.principal} onClick={() => setEditando("novo")}>+ Novo Destino</button>
                    )}
                </div>

                {erroLista && <p className={styles.erro} role="alert">{erroLista}</p>}

                <table data-tour="destinos-tabela">
                    <thead>
                        <tr>
                            <th>Destino</th>
                            <th>Cidade</th>
                            <th>Preço</th>
                            <th>Duração</th>
                            <th>No site</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {destinos.map((d) => (
                            <tr key={d.id}>
                                <td data-titulo="Destino">{d.nome}</td>
                                <td data-titulo="Cidade">{d.cidade} - {d.uf}</td>
                                <td data-titulo="Preço" className={styles.semQuebra}>{formatarPreco(d.preco)}</td>
                                <td data-titulo="Duração">{formatarDuracao(d.dias)}</td>
                                <td data-titulo="No site">{d.ativo ? "Sim" : "Não"}</td>
                                <td className={`${styles.acoes} ${styles.semQuebra}`}>
                                    <button type="button" onClick={() => setEditando(d)}>Editar</button>
                                    {editavel && (
                                        <button type="button" className={styles.perigo} onClick={() => setExcluindo(d)}>Excluir</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {editando && (
                <FormularioDestino
                    destino={editando === "novo" ? null : editando}
                    simulacao={!editavel}
                    onSimulado={simulado}
                    onSalvo={salvo}
                    onCancelar={() => setEditando(null)}
                />
            )}

            {excluindo && (
                <div className={styles.fundo}>
                    <div className={styles.janela} role="alertdialog" aria-modal="true" aria-labelledby="titulo-exclusao">
                        <h2 id="titulo-exclusao">Confirmar exclusão</h2>
                        <p>Tem certeza que deseja excluir o destino <strong>{excluindo.nome}</strong>?</p>
                        <div className={styles.botoes}>
                            <button type="button" onClick={() => setExcluindo(null)} autoFocus>Cancelar</button>
                            <button type="button" className={styles.perigo} onClick={excluir}>Excluir</button>
                        </div>
                    </div>
                </div>
            )}

            {aviso && <FeedbackModal {...aviso} onClose={() => setAviso(null)} />}
        </section>
    );
};

export default GerenciarDestinos;
