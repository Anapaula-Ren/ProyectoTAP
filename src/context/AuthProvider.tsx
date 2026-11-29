import { useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'

type Props = { children: ReactNode }

const AuthProvider = ({ children }: Props) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        return sessionStorage.getItem('psico_auth') === 'true'
    })

    const login = async (email: string, password: string) => {
        try {
            // 1. Hacemos la petición GET al endpoint de tu compañero
            // OJO: Asegúrate de que el puerto sea el correcto (5199 según lo que vimos)
            const response = await fetch(`http://localhost:5199/ObtenerLogin?email=${encodeURIComponent(email)}`)
            
            if (!response.ok) {
                return false // Si el servidor falla o el correo no existe
            }

            const data = await response.json()

            // 2. Validamos la contraseña
            // Tu compañero devuelve el objeto con la propiedad "passwordHash"
            if (data && data.passwordHash === password) {
                setIsAuthenticated(true)
                sessionStorage.setItem('psico_auth', 'true')
                return true
            }
            
            return false // La contraseña no coincide
        } catch (error) {
            console.error("Error de conexión con el servidor:", error)
            return false
        }
    }

    const logout = () => {
        setIsAuthenticated(false)
        sessionStorage.removeItem('psico_auth')
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider