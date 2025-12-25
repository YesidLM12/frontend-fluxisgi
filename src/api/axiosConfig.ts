import axios from "axios";
import { authServices} from "../services/authServices.ts";

const api = axios.create({
    baseURL: "http://127.0.0.1:8080/api",
});

api.interceptors.request.use(
    (config) => {
        const token = authServices.getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;