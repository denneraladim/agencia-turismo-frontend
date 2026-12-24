import { useEffect, useState, type FormEvent } from "react";
import styles from "./Usuarios.module.scss";
import { CHAVE_USUARIOS, carregarUsuarios, type Funcao, type Usuario } from "../../data/usuarios";
import { useAuth } from "../../contexts/auth";
import FeedbackModal from "../../Components/FeedbackModal";

const novo: Usuario = { id: 0, nome: "", email: "", funcao: "Atendente" };

const Usuarios = () => {
    const { usuario: logado } = useAuth();
    const [usuarios, setUsuarios] = useState(carregarUsuarios);
    // usuário no formulário (id 0 = novo); null = formulário fechado
    const [editando, setEditando] = useState<Usuario | null>(null);
    const [excluindo, setExcluindo] = useState<Usuario | null>(null);
    const [aviso, setAviso] = useState<{ titulo: string; mensagem: string } | null>(null);
    const [erro, setErro] = useState("");

    useEffect(() => sessionStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios)), [usuarios]);

    const abrir = (usuario: Usuario) => {
        setErro("");
        setEditando(usuario);
    };

    const salvar = (evento: FormEvent) => {
        evento.preventDefault();
        if (!editando) return;
        const dados = { ...editando, nome: editando.nome.trim(), email: editando.email.trim().toLowerCase() };

        if (!dados.nome) return setErro("Informe o nome completo.");
        if (usuarios.some((u) => u.email === dados.email && u.id !== dados.id)) {
            return setErro("Já existe um usuário com esse e-mail.");
        }

        if (dados.id) {
            setUsuarios(usuarios.map((u) => (u.id === dados.id ? dados : u)));
            setAviso({ titulo: "Atualização realizada!", mensagem: `Cadastro de ${dados.nome} atualizado com sucesso!` });
        } else {
            setUsuarios([...usuarios, { ...dados, id: Date.now() }]);
            setAviso({ titulo: "Cadastro realizado!", mensagem: `${dados.nome} foi cadastrado (simulação, nenhum e-mail é enviado).` });
        }
        setEditando(null);
    };

    const excluir = () => {
        if (!excluindo) return;
        setUsuarios(usuarios.filter((u) => u.id !== excluindo.id));
        setAviso({ titulo: "Exclusão realizada!", mensagem: `Usuário ${excluindo.nome} excluído com sucesso!` });
        setExcluindo(null);
    };

    const proprio = editando?.id === logado?.id;

    return (
        <section className={styles.usuarios} aria-labelledby="titulo-usuarios">
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div>
                        <h1 id="titulo-usuarios">Gerenciamento de Usuários</h1>
                        <p>Visualize e gerencie os acessos do sistema (demonstração).</p>
                    </div>
                    <button type="button" className={styles.principal} onClick={() => abrir(novo)}>+ Novo Usuário</button>
                </div>

                <table>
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
                                    <button type="button" onClick={() => abrir(u)}>Editar</button>
                                    {u.id !== logado?.id && (
                                        <button type="button" className={styles.perigo} onClick={() => setExcluindo(u)}>
                                            Excluir
                                        </button>
                                    )}
                                </td>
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
                            <button type="submit" className={styles.principal}>Salvar</button>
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
