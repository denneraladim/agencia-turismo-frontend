import { useEffect, useState, type FormEvent } from "react";
import styles from "./Usuarios.module.scss";
import { paraUsuario, type Funcao, type Usuario, type UsuarioApi } from "../../data/usuarios";
import { Role } from "../../types/roles";
import { api, mensagemDe } from "../../services/api";
import { useAuth } from "../../contexts/auth";
import FeedbackModal from "../../Components/FeedbackModal";
import CampoSenha from "../../Components/CampoSenha";

const novo: Usuario = { id: 0, nome: "", email: "", funcao: "Atendente" };

const Usuarios = () => {
    const { usuario: logado } = useAuth();
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [senhaInicial, setSenhaInicial] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [erroLista, setErroLista] = useState("");
    // usuário no formulário (id 0 = novo); null = formulário fechado
    const [editando, setEditando] = useState<Usuario | null>(null);
    const [excluindo, setExcluindo] = useState<Usuario | null>(null);
    const [aviso, setAviso] = useState<{ titulo: string; mensagem: string } | null>(null);
    const [erro, setErro] = useState("");

    useEffect(() => {
        api<UsuarioApi[]>("/usuarios")
            .then((dados) => setUsuarios(dados.map(paraUsuario)))
            .catch((falha) => setErroLista(mensagemDe(falha)));
    }, []);

    const abrir = (usuario: Usuario) => {
        setErro("");
        setSenhaInicial("");
        setEditando(usuario);
    };

    const salvar = async (evento: FormEvent) => {
        evento.preventDefault();
        if (!editando) return;
        const nome = editando.nome.trim();
        if (!nome) return setErro("Informe o nome completo.");

        const corpo = { nome, email: editando.email.trim(), role: Role[editando.funcao] };
        setErro("");
        setEnviando(true);
        try {
            if (editando.id) {
                const salvo = paraUsuario(await api<UsuarioApi>(`/usuarios/${editando.id}`, "PUT", corpo));
                setUsuarios(usuarios.map((u) => (u.id === salvo.id ? salvo : u)));
                setAviso({ titulo: "Atualização realizada!", mensagem: `Cadastro de ${salvo.nome} atualizado com sucesso!` });
            } else {
                const criado = paraUsuario(await api<UsuarioApi>("/usuarios", "POST", { ...corpo, senha: senhaInicial }));
                setUsuarios([...usuarios, criado]);
                setAviso({ titulo: "Cadastro realizado!", mensagem: `${criado.nome} já pode entrar com a senha inicial. Nenhum e-mail é enviado.` });
            }
            setEditando(null);
        } catch (falha) {
            setErro(mensagemDe(falha));
        } finally {
            setEnviando(false);
        }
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

    const proprio = editando?.id === logado?.id;
    const podeAlterar = !logado?.somenteLeitura;

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-usuarios">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-usuarios">Gerenciamento de Usuários</h1>
                        <p>
                            {podeAlterar
                                ? "Visualize e gerencie os acessos do sistema (demonstração)."
                                : "Demonstração: esta conta apenas visualiza os usuários."}
                        </p>
                    </div>
                    {podeAlterar && (
                        <button type="button" className={styles.principal} onClick={() => abrir(novo)}>+ Novo Usuário</button>
                    )}
                </div>

                {erroLista && <p className={styles.erro} role="alert">{erroLista}</p>}

                <table>
                    <thead>
                        <tr>
                            <th>Nome completo</th>
                            <th>E-mail</th>
                            <th>Função</th>
                            {podeAlterar && <th>Ações</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((u) => (
                            <tr key={u.id}>
                                <td data-titulo="Nome">{u.nome}</td>
                                <td data-titulo="E-mail">{u.email}</td>
                                <td data-titulo="Função">{u.funcao}</td>
                                {podeAlterar && (
                                    <td className={styles.acoes}>
                                        <button type="button" onClick={() => abrir(u)}>Editar</button>
                                        {u.id !== logado?.id && (
                                            <button type="button" className={styles.perigo} onClick={() => setExcluindo(u)}>
                                                Excluir
                                            </button>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {editando && (
                <div className={styles.fundo}>
                    <form className={styles.janela} onSubmit={salvar} role="dialog" aria-modal="true" aria-labelledby="titulo-formulario">
                        <h2 id="titulo-formulario">{editando.id ? "Editar Usuário" : "Cadastrar Novo Usuário"}</h2>
                        {erro && <p className={styles.erro} role="alert">{erro}</p>}
                        <label>
                            Nome completo
                            <input
                                value={editando.nome}
                                onChange={(e) => setEditando({ ...editando, nome: e.target.value })}
                                autoFocus
                                required
                            />
                        </label>
                        <label>
                            E-mail
                            <input
                                type="email"
                                value={editando.email}
                                onChange={(e) => setEditando({ ...editando, email: e.target.value })}
                                disabled={proprio}
                                required
                            />
                        </label>
                        {!editando.id && (
                            <CampoSenha
                                rotulo="Senha inicial (mínimo de 8 caracteres)"
                                autoComplete="new-password"
                                minLength={8}
                                value={senhaInicial}
                                onChange={(e) => setSenhaInicial(e.target.value)}
                                required
                            />
                        )}
                        <label>
                            Função
                            <select
                                value={editando.funcao}
                                onChange={(e) => setEditando({ ...editando, funcao: e.target.value as Funcao })}
                                disabled={proprio}
                            >
                                <option>Atendente</option>
                                <option>Admin</option>
                            </select>
                        </label>
                        <div className={styles.botoes}>
                            <button type="button" onClick={() => setEditando(null)}>Cancelar</button>
                            <button type="submit" className={styles.principal} disabled={enviando}>Salvar</button>
                        </div>
                    </form>
                </div>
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
