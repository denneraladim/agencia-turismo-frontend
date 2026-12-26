
import { Link } from "react-router-dom";
import Banner from "../../Components/Banner";
import styles from "./Privacidade.module.scss";

const Privacidade = () => {
    return (
        <section className={styles.privacidade}>
            <Banner titulo="Privacidade" subtitulo="Política de privacidade" />

            <article>
                <p className={styles.aviso}>
                    Este é um site fictício, criado para demonstração. A agência não existe,
                    nenhuma viagem é vendida e os preços e contatos são apenas exemplos.
                </p>

                <h2>Dados do formulário</h2>
                <p>
                    A página de orçamento pede Nome, Telefone e Destino. Essas informações são
                    enviadas para a API da demonstração e mantidas na memória até o servidor
                    reiniciar. Qualquer visitante pode entrar como administrador de demonstração e
                    ver o nome, o destino e os últimos 4 dígitos do telefone. Ninguém entrará em
                    contato.
                </p>
                <p>Recomendamos preencher o formulário com dados inventados.</p>

                <h2>Cadastro e login</h2>
                <p>
                    O cadastro pede nome completo, e-mail e senha. Eles são enviados para a API da
                    demonstração, que guarda a senha apenas de forma cifrada (hash) e mantém os dados na
                    memória até o servidor reiniciar. Qualquer visitante pode entrar como administrador de
                    demonstração e ver o nome cadastrado e parte do e-mail.
                    No seu navegador fica só o código da sessão, apagado ao sair ou ao fechar a aba.
                    Não use dados reais.
                </p>

                <h2>Cookies</h2>
                <p>Este site não cria cookies e não usa ferramentas de análise ou publicidade.</p>

                <h2>Serviços de terceiros</h2>
                <p>
                    As fontes do texto são carregadas do Google Fonts. Ao abrir o site, seu
                    navegador se conecta aos servidores do Google, que recebem dados técnicos como
                    o endereço IP.
                </p>

                <h2>Seus direitos</h2>
                <p>
                    A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante, entre outros, o
                    direito de acessar, corrigir e excluir dados pessoais. Nesta demonstração, os dados
                    do formulário e do cadastro são apagados quando o servidor reinicia.
                </p>

                <h2>Contato</h2>
                <p>
                    Os canais de demonstração estão na página de <Link to="/contatos">Contatos</Link>.
                </p>

                <p className={styles.data}>Última atualização: 26 de dezembro de 2026.</p>
            </article>
        </section>
    )
}

export default Privacidade;
