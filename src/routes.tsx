import { BrowserRouter, Route, Routes } from "react-router-dom"
import PageBase from "./Pages/PageBase";
import Home from "./Pages/Home";
import Sobre from "./Pages/Sobre";
import Contatos from "./Pages/Contatos";
import Destinos from "./Pages/Destinos";
import DetalhesDestino from "./Pages/DetalhesDestino";
import Reserva from "./Pages/Reserva";
import Privacidade from "./Pages/Privacidade";
import NotFound from "./Pages/NotFound";
import Login from "./Pages/Login";
import Usuarios from "./Pages/Usuarios";
import PrivateRoutes from "./Routes/PrivateRoutes.";
import { Role } from "./types/roles";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* públicas */}
                <Route path="/login" element={ <Login/>}/>

                <Route path="/" element={<PageBase/>}>
                    {/* públicas */}
                    <Route index element={ <Home/>}/>
                    <Route path="/sobre" element={ <Sobre/>}/>
                    <Route path="/privacidade" element={ <Privacidade/>}/>

                    {/* privadas */}
                    <Route
                        path="/destinos"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Destinos/>
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/destinos/:slug"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <DetalhesDestino/>
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/reserva"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Reserva/>
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/contatos"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Contatos/>
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/usuarios"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin]}>
                                <Usuarios/>
                            </PrivateRoutes>
                        }
                    />

                    <Route path="*" element={ <NotFound/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;
