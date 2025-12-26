import "../styles/login.css";
import {useState} from "react";
import {authServices} from "../services/authServices.ts";
import {useNavigate} from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await authServices.login({email, password});
            // Guardar token
            localStorage.setItem("token", response.token);
            // Redireccionar
            navigate("/dashboard");

        } catch {
            setError("Credenciales incorrectas");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login align-items-center d-flex justify-content-center">
            <form onSubmit={handleSubmit} className="container form-container">

                <h1 className="text-center">SGI</h1>
                <h5 className="text-center">Iniciar Sesión</h5>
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


                <button type="submit" className="btn btn-dark" disabled={loading}>
                    {loading ? "Ingresando..." : "Iniciar Sesión"}
                </button>
                {error && <p className="text-danger text-center">{error}</p>}
            </form>

        </div>
    );
};

export default Login;