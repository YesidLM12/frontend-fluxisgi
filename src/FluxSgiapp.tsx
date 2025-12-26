import {Route, Routes } from "react-router-dom";
import Login from "./pages/Login.tsx";


const FluxSgiapp = () => {

    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path={"/registro"}  />
        </Routes>
    );
};

export default FluxSgiapp;