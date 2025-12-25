import "../styles/login.css";
import {useState} from "react";
import { authServices} from "../services/authServices.ts";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        console.log("Submit ejecutado");

        try {
            await  authServices.login({email, password});

            // navigate ("/dashboard");
        }catch {
            setError("Credenciales incorrectas");
        }finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid login">
            <h1>SGI</h1>
            <form onSubmit={handleSubmit} className="container-mt5">
                <h5>Iniciar Sesión</h5>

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
                    <div id="emailHelp" className="form-text">No compartas tú email con nadie más.</div>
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

                {error && <p className="text-danger">{error}</p>}

                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? "Ingresando..." : "Iniciar Sesión"}
                </button>
            </form>

        </div>
    );
};

export default Login;