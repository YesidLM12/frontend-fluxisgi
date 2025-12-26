import {useState} from "react";
import {useNavigate} from "react-router-dom";
import * as React from "react";
import type {AuthResponse} from "../types/auth.ts";
import {authServices} from "../services/authServices.ts";

const Registro = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [rol, setRol] = useState("VENDEDOR");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setLoading(true);

        try {
            const response: AuthResponse = await authServices.registro({email, password, username, rol});
            localStorage.setItem("usuario", response.userId);
            navigate("/login");
        } catch {
            setError("Error al registrarse");
        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <form onSubmit={handleSubmit} className="form-container">
                <h1 className="text-center">SGI</h1>
                <h5 className="text-center">Registro</h5>

                <div className="mb-3">
                    <label htmlFor="inputUsername" className="form-label">Nombre de usuario</label>
                    <input
                        type="text"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="form-control"
                        id="inputUsername"
                        aria-describedby="usernameHelp"
                        placeholder="Nombre de usuario"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="inputEmail" className="form-label">Correo Electronico</label>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-control"
                        id="inputEmail"
                        aria-describedby="emailHelp"
                        placeholder="E-mail"
                        required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="InputPassword" className="form-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control"
                        id="inputPassword"
                        aria-describedby="passwordHelp"
                        placeholder="Password"
                        required/>
                </div>

                <div className="mb-3">
                    <label htmlFor="inputRol" className="form-label">Rol de Usuario</label>
                    <select
                        name="rol"
                        id="rol"
                        className="form-select"
                        onChange={(e) => setRol(e.target.value)}>
                        <option value="VENDEDOR" selected>Vendedor</option>
                        <option value="ADMIN">Administrador</option>
                        <option value="ALMACENISTA">Almacenista</option>
                    </select>
                </div>

                <button className="btn btn-dark">
                    {loading ? "Registrando..." : "Registrarse"}
                </button>

                {error && <p className="text-danger text-center">{error}</p>}
            </form>
        </div>
    )
}

export default Registro;