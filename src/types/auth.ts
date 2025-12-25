export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    userId: string;
    email: string;
    rol: string;
}

export interface User {
    id: string;
    email: string;
    rol: string;
}

export interface RegistroRequest {
    email: string;
    password: string;
    username: string;
    rol?: string;
}