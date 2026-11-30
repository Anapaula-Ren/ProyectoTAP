import { createContext } from "react";

type AuthContextValue = {
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>; // <-- Ahora es Promise
    logout: () => void;
}
export const AuthContext = createContext<AuthContextValue>({
    isAuthenticated: false,
    login: () => Promise.resolve(false),
    logout: () => {}
});