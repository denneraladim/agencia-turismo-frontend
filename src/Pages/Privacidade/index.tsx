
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
                    enviadas para a API da demonstração e gravadas em um banco de dados. O sistema
                    mantém apenas os 50 pedidos mais recentes e apaga os mais antigos. Qualquer
                    visitante pode entrar como administrador de demonstração e ver o nome, o destino
                    e os últimos 4 dígitos do telefone. Ninguém entrará em contato.
                </p>
                <p>Recomendamos preencher o formulário com dados inventados.</p>

                <h2>Cadastro e login</h2>
                <p>
                    O cadastro pede nome completo, e-mail e senha. Eles são enviados para a API da
                    demonstração, que os grava em um banco de dados e guarda a senha apenas de forma
                    cifrada (hash). O sistema mantém apenas as 20 contas de visitantes mais recentes e
                    apaga as mais antigas. Qualquer visitante pode entrar como administrador de
                    demonstração e ver o nome cadastrado e parte do e-mail.
                    No seu navegador fica só o cookie da sessão.
                    Não use dados reais.
                </p>

                <h2>Cookies</h2>
                <p>
                    Ao entrar, o site cria um único cookie, necessário para manter o login. Ele
                    guarda o código da sessão, não pode ser lido por scripts da página e é apagado
                    ao sair ou ao fechar o navegador. O site não usa ferramentas de análise ou
                    publicidade.
                </p>

                <h2>Serviços de terceiros</h2>
                <p>
                    As fontes do texto são carregadas do Google Fonts. Ao abrir o site, seu
                    navegador se conecta aos servidores do Google, que recebem dados técnicos como
                    o endereço IP.
                </p>
                <p>
                    O site é hospedado na Vercel, a API no Render e o banco de dados no Neon. Esses
                    serviços podem receber dados técnicos, como o endereço IP, e o Neon armazena os
                    dados enviados.
                </p>

                <h2>Seus direitos</h2>
                <p>
                    A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante, entre outros, o
                    direito de acessar, corrigir e excluir dados pessoais. Nesta demonstração não há
                    opção no site para excluir seus dados: eles são apagados automaticamente quando
                    chegam registros mais novos. Por isso, não use dados reais.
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
