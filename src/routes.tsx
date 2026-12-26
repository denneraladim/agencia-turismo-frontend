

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
import Cadastro from "./Pages/Cadastro";
import RecuperarSenha from "./Pages/RecuperarSenha";
import RedefinirSenha from "./Pages/RedefinirSenha";
import Usuarios from "./Pages/Usuarios";
import AlterarSenha from "./Pages/AlterarSenha";
import PrivateRoutes from "./Routes/PrivateRoutes.";
import { Role } from "./types/roles";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/recuperar-senha" element={<RecuperarSenha />} />
                <Route path="/redefinir-senha" element={<RedefinirSenha />} />
                <Route path="/" element={<PageBase />}>
                    <Route index element={<Home />} />
                    <Route path="/sobre" element={<Sobre />} />
                    <Route path="/privacidade" element={<Privacidade />} />

                    {/* privadas */}

                    <Route
                        path="/destinos"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Destinos />
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/destinos/:slug"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <DetalhesDestino />
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/reserva"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Reserva />
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/contatos"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin, Role.Atendente]}>
                                <Contatos />
                            </PrivateRoutes>
                        }
                    />
                    <Route
                        path="/usuarios"
                        element={
                            <PrivateRoutes allowedRoles={[Role.Admin]}>
                                <Usuarios />
                            </PrivateRoutes>
                        }
                    />

                    <Route
                        path="/senha"
                        element={
                            <PrivateRoutes>
                                <AlterarSenha />
                            </PrivateRoutes>
                        }
                    />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;
