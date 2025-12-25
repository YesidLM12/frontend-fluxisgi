import axios from 'axios';
import type {LoginRequest, AuthResponse, User, RegistroRequest} from "../types/auth.ts";

const API_URL = "http://localhost:8080/api/auth";

/*====================================================
*                   REGISTRO
* ====================================================*/

const registro = async (credentials: RegistroRequest): Promise<AuthResponse> => {
    console.log("AutService.register",credentials);

    const { data } = await axios.post<AuthResponse>(`{API_URL}/register`, credentials);

    const user: User = {
        id: data.userId,
        email: data.email,
        rol: data.rol,
    };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(user));

    return data;
}

/*=====================================================
*                   LOGIN
* =====================================================
*/
const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
    console.log("AuthService.login llamado", credentials);
    const {data} = await axios.post(`${API_URL}/login`, credentials);

    const user: User = {
        id:data.userId,
        email: data.email,
        rol: data.rol,
    };

    // Guardamos el token y el usuario en localstorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(user));

    return data;
};


/*=======================================================
*                   LOGOUT
* =======================================================
* */

const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

/*======================================================
*                     OBTENER USUARIO
* ======================================================*/

const getCurrentUser = (): User | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

/*=======================================================
*                   OBTENER EL TOKEN
* =======================================================*/

const getToken = (): string | null => {
    return localStorage.getItem("token");
};

export const authServices = {
    registro,
    login,
    logout,
    getCurrentUser,
    getToken,
};