import styles from "./Destinos.module.scss";

// ATENÇÃO: preços de exemplo, trocar pelos valores reais da agência
const destinos = [
    { local: "Parque Ibirapuera", cidade: "São Paulo", uf: "SP", preco: 70 },
    { local: "Cataratas do Iguaçu", cidade: "Foz do Iguaçu", uf: "PR", preco: 220 },
    { local: "Pão de Açúcar", cidade: "Rio de Janeiro", uf: "RJ", preco: 190 },
    { local: "Praia de Copacabana", cidade: "Rio de Janeiro", uf: "RJ", preco: 90 },
    { local: "Lençóis Maranhenses", cidade: "Barreirinhas", uf: "MA", preco: 250 },
    { local: "Jericoacoara", cidade: "Jijoca de Jericoacoara", uf: "CE", preco: 180 },
    { local: "Pantanal", cidade: "Corumbá", uf: "MS", preco: 350 },
    { local: "Pelourinho", cidade: "Salvador", uf: "BA", preco: 110 },
    { local: "Fernando de Noronha", cidade: "Fernando de Noronha", uf: "PE", preco: 400 },
    { local: "Porto de Galinhas", cidade: "Ipojuca", uf: "PE", preco: 160 },
];

const formatarPreco = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const Destinos = () => {
    return (
        <section className={styles.destinos} aria-labelledby="titulo-destinos">
            <h1 id="titulo-destinos">Destinos</h1>
            <p className={styles.intro}>Alguns locais muito procurados por brasileiros e estrangeiros. Preços ilustrativos, consulte a agência.</p>

            <ul className={styles.lista}>
                {destinos.map(({ local, cidade, uf, preco }) => (
                    <li key={`${cidade}-${local}`} className={styles.card}>
                        <h2>{local}</h2>
                        <p className={styles.cidade}>{cidade} - {uf}</p>
                        <p className={styles.preco}>{formatarPreco(preco)}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Destinos;
