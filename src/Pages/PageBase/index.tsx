
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Container from "../../Components/Container"
import Header from "../../Components/Header"
import Footer from "../../Components/Footer"

const PageBase = () => {
    const { pathname } = useLocation();
    // cada página nova começa do topo
    useEffect(() => { document.documentElement.scrollTop = 0; }, [pathname]);

    return (
        <>
            <Header />
            <main>
                <Container>
                    <Outlet />
                </Container>
            </main>
            <Footer />
        </>
    )
}

export default PageBase;
