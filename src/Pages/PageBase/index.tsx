
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Container from "../../Components/Container"
import Header from "../../Components/Header"
import Footer from "../../Components/Footer"
import styles from "./PageBase.module.scss"

const PageBase = () => {
    const { pathname } = useLocation();
    // cada página nova começa do topo
    useEffect(() => { document.documentElement.scrollTop = 0; }, [pathname]);

    return (
        <>
            <Header />
            <div className={styles.conteudo}>
                <main>
                    <Container>
                        <Outlet />
                    </Container>
                </main>
                <Footer />
            </div>
        </>
    )
}

export default PageBase;
