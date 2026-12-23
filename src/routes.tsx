
import { BrowserRouter, Route, Routes } from "react-router-dom"
import PageBase from "./Pages/PageBase";
import Home from "./Pages/Home";
import Sobre from "./Pages/Sobre";
import Contatos from "./Pages/Contatos";
import Destinos from "./Pages/Destinos";
import Reserva from "./Pages/Reserva";
import Privacidade from "./Pages/Privacidade";
import NotFound from "./Pages/NotFound";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PageBase/>}>
                    <Route index element={ <Home/>}/>
                    <Route path="/sobre" element={ <Sobre/>}/>
                    <Route path="/destinos" element={ <Destinos/>}/>
                    <Route path="/reserva" element={ <Reserva/>}/>
                    <Route path="/contatos" element={ <Contatos/>}/>
                    <Route path="/privacidade" element={ <Privacidade/>}/>
                    <Route path="*" element={ <NotFound/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;

