import { useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'

type Props = { children: ReactNode }

const AuthProvider = ({ children }: Props) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        return sessionStorage.getItem('psico_auth') === 'true'
    })

    // Ahora la función recibe el email y la contraseña
    const login = async (email: string, password: string) => {
         if (password === "admin") {
            setIsAuthenticated(true)
            sessionStorage.setItem('psico_auth', 'true')
            return true
        }
        return false
        
        /*try {
            // AQUÍ PONES LA URL DE TU COMPAÑERO (Local o la de Render)
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ correo: email, password: password })
            })

            if (response.ok) {
                // Si la base de datos dice "Sí existe", guardamos la sesión
                setIsAuthenticated(true)
                sessionStorage.setItem('psico_auth', 'true')
                return true
            }
            return false
        } catch (error) {
            console.error("Error de conexión", error)
            return false
        }*/
    }

     const logout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('psico_auth') // Borra la sesión guardada
  }

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider