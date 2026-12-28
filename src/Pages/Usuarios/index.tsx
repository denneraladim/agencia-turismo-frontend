import { useEffect, useState } from "react";
import styles from "./Usuarios.module.scss";
import { paraUsuario, type Usuario, type UsuarioApi } from "../../data/usuarios";
import { api, mensagemDe } from "../../services/api";
import { useAuth } from "../../contexts/auth";
import FeedbackModal from "../../Components/FeedbackModal";
import FormularioUsuario from "./FormularioUsuario";
import TourGuiado from "../../Components/TourGuiado";
import { usuariosTour } from "../../tours/usuariosTour";

const novo: Usuario = { id: 0, nome: "", email: "", funcao: "Atendente" };

const Usuarios = () => {
    const { usuario: logado } = useAuth();
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [erroLista, setErroLista] = useState("");
    const [editando, setEditando] = useState<Usuario | null>(null);
    const [excluindo, setExcluindo] = useState<Usuario | null>(null);
    const [aviso, setAviso] = useState<{ titulo: string; mensagem: string } | null>(null);

    useEffect(() => {
        api<UsuarioApi[]>("/usuarios")
            .then((dados) => setUsuarios(dados.map(paraUsuario)))
            .catch((falha) => setErroLista(mensagemDe(falha)));
    }, []);

    const salvo = (usuario: Usuario) => {
        if (editando?.id) {
            setUsuarios(usuarios.map((u) => (u.id === usuario.id ? usuario : u)));
            setAviso({ titulo: "Atualização realizada!", mensagem: `Cadastro de ${usuario.nome} atualizado com sucesso!` });
        } else {
            setUsuarios([...usuarios, usuario]);
            setAviso({ titulo: "Cadastro realizado!", mensagem: `${usuario.nome} já pode entrar com a senha inicial. Nenhum e-mail é enviado.` });
        }
        setEditando(null);
    };

    const excluir = async () => {
        if (!excluindo) return;
        const { id, nome } = excluindo;
        setExcluindo(null);
        setErroLista("");
        try {
            await api(`/usuarios/${id}`, "DELETE");
            setUsuarios(usuarios.filter((u) => u.id !== id));
            setAviso({ titulo: "Exclusão realizada!", mensagem: `Usuário ${nome} excluído com sucesso!` });
        } catch (falha) {
            setErroLista(mensagemDe(falha));
        }
    };

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-usuarios">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-usuarios">Gerenciamento de Usuários</h1>
                        <p>Visualize e gerencie os acessos do sistema (demonstração). Contas protegidas não podem ser alteradas.</p>
                    </div>
                    <TourGuiado passos={usuariosTour} />
                    <button type="button" data-tour="usuarios-novo" className={styles.principal} onClick={() => setEditando(novo)}>+ Novo Usuário</button>
                </div>

                {erroLista && <p className={styles.erro} role="alert">{erroLista}</p>}

                <table data-tour="usuarios-lista">
                    <thead>
                        <tr>
                            <th>Nome completo</th>
                            <th>E-mail</th>
                            <th>Função</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((u) => (
                            <tr key={u.id}>
                                <td data-titulo="Nome">{u.nome}</td>
                                <td data-titulo="E-mail">{u.email}</td>
                                <td data-titulo="Função">{u.funcao}</td>
                                <td className={styles.acoes}>
                                    {u.protegido ? "Protegido" : (
                                        <>
                                            <button type="button" onClick={() => setEditando(u)}>Editar</button>
                                            {u.id !== logado?.id && (
                                                <button type="button" className={styles.perigo} onClick={() => setExcluindo(u)}>
                                                    Excluir
                                                </button>
                                            )}
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {editando && (
                <FormularioUsuario
                    usuario={editando}
                    proprio={editando.id === logado?.id}
                    onSalvo={salvo}
                    onCancelar={() => setEditando(null)}
                />
            )}

            {excluindo && (
                <div className={styles.fundo}>
                    <div className={styles.janela} role="alertdialog" aria-modal="true" aria-labelledby="titulo-exclusao">
                        <h2 id="titulo-exclusao">Confirmar exclusão</h2>
                        <p>Tem certeza que deseja excluir o usuário <strong>{excluindo.nome}</strong>?</p>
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

export default Usuarios;
