import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import AppointmentProvider from './context/AppointmentProvider'
import AuthProvider from './context/AuthProvider' // <-- NUEVO
import AgendarPage from './components/AgendarPage'
import ConsultasPage from './components/ConsultasPage'
import LoginModal from './components/LoginModal' // <-- NUEVO
import { AuthContext } from './context/AuthContext' // <-- NUEVO
import { useContext } from 'react' // <-- NUEVO

function AppContent() {
  const { isAuthenticated, logout } = useContext(AuthContext)

  return (
    <BrowserRouter>
      <header className="page-frame top-frame">
        <div className="color-band green-band"></div>
        <div className="color-band main-band">
          <h1 className="header-title">
            <span className="psi-symbol">&#936;</span> Consultorio Psicológico
          </h1>
                  <nav>
            <NavLink to="/" className={({ isActive }) => isActive ? 'activo' : ''} end>
              Agendar
            </NavLink>
            <NavLink to="/consultas" className={({ isActive }) => isActive ? 'activo' : ''}>
              Revisión
            </NavLink>
            
            {/* Si está autenticada, mostramos el botón de salir con el mismo estilo de enlace */}
            {isAuthenticated && (
              <NavLink 
                to="/" // Lo mandamos a agendar
                onClick={logout} // Cerramos sesión
                className={({ isActive }) => isActive ? 'activo' : ''}
                style={{ cursor: 'pointer' }}
              >
                Cerrar Sesión
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<AgendarPage />} />
        
        {/* RUTA PROTEGIDA */}
        <Route 
          path="/consultas" 
          element={isAuthenticated ? <ConsultasPage /> : <LoginModal />} 
        />
      </Routes>

      <footer className="page-frame bottom-frame">
         {/* ... Tu footer ... */}
      </footer>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AppointmentProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </AppointmentProvider>
  )
}

export default App

