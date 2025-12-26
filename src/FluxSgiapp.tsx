import {BrowserRouter, Route, Routes} from "react-router-dom";
import Login from "./pages/Login.tsx";
import Registro from "./pages/Registro.tsx";



const FluxSgiapp = () => {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/registro" element={<Registro/>}/>
                <Route path="/login" element={<Login/>}/>
            </Routes>
        </BrowserRouter>
    );
};

export default FluxSgiapp;