import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, Navigate } from "react-router-dom";
import CartaoAcesso from "../../Components/CartaoAcesso";
import styles from "../../Components/CartaoAcesso/CartaoAcesso.module.scss";
import CampoSenha from "../../Components/CampoSenha";
import { useAuth } from "../../contexts/auth";
import { api, mensagemDe } from "../../services/api";

const vazio = { nome: "", sobrenome: "", email: "", confirmarEmail: "", senha: "", confirmarSenha: "" };

const textos: [keyof typeof vazio, string, InputHTMLAttributes<HTMLInputElement>][] = [
    ["nome", "Nome", { autoComplete: "given-name", placeholder: "Digite o seu nome" }],
    ["sobrenome", "Sobrenome", { autoComplete: "family-name", placeholder: "Digite o seu sobrenome" }],
    ["email", "E-mail", { type: "email", autoComplete: "email", placeholder: "Digite o seu e-mail" }],
    ["confirmarEmail", "Confirme seu e-mail", { type: "email", autoComplete: "email", placeholder: "Confirme seu e-mail" }],
];

const senhas: [keyof typeof vazio, string, string][] = [
    ["senha", "Senha", "Mínimo de 8 caracteres"],
    ["confirmarSenha", "Confirmar senha", "Confirme a senha"],
];

const Cadastro = () => {
    const { usuario, entrar } = useAuth();
    const [dados, setDados] = useState(vazio);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    if (usuario) return <Navigate to="/" replace />;

    const enviar = async (evento: FormEvent) => {
        evento.preventDefault();
        const nome = dados.nome.trim();
        const sobrenome = dados.sobrenome.trim();
        const email = dados.email.trim().toLowerCase();
        if (!nome || !sobrenome) return setErro("Informe o nome e o sobrenome.");
        if (email !== dados.confirmarEmail.trim().toLowerCase()) return setErro("Os e-mails são diferentes.");
        if (dados.senha !== dados.confirmarSenha) return setErro("As senhas são diferentes.");

        setErro("");
        setEnviando(true);
        try {
            await api("/cadastro", "POST", { nome: `${nome} ${sobrenome}`, email, senha: dados.senha });
            await entrar(email, dados.senha);
        } catch (falha) {
            setErro(mensagemDe(falha));
            setEnviando(false);
        }
    };

    const alterar = (campo: keyof typeof vazio, valor: string) => setDados({ ...dados, [campo]: valor });

    return (
        <CartaoAcesso titulo="Cadastrar">
            <p className={styles.aviso}>Este é um site de demonstração: não use dados nem senhas reais.</p>

            <form onSubmit={enviar}>
                {textos.map(([campo, rotulo, atributos]) => (
                    <div key={campo} className={styles.campo}>
                        <label htmlFor={campo}>{rotulo} *</label>
                        <input
                            {...atributos}
                            id={campo}
                            value={dados[campo]}
                            onChange={(e) => alterar(campo, e.target.value)}
                            required
                        />
                    </div>
                ))}

                {senhas.map(([campo, rotulo, dica]) => (
                    <CampoSenha
                        key={campo}
                        rotulo={`${rotulo} *`}
                        placeholder={dica}
                        autoComplete="new-password"
                        minLength={8}
                        value={dados[campo]}
                        onChange={(e) => alterar(campo, e.target.value)}
                        required
                    />
                ))}

                {/* junto do botão, para ser visto sem rolar a página */}
                {erro && <div className={styles.erro} role="alert">{erro}</div>}

                <button type="submit" className={styles.principal} disabled={enviando}>Registrar gratuitamente</button>
            </form>

            <div className={styles.links}>
                <Link to="/login">Já tenho conta</Link>
            </div>
        </CartaoAcesso>
    );
};

export default Cadastro;
