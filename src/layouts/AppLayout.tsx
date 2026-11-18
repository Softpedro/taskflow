import { Footer } from "@/components/Footer/Footer"
import { AuthProvider } from "@/context/AuthContext"
import { ThemeContext, type Theme } from "@/context/ThemeContext"
import { useLocalStorage } from "@/hooks/useLocalStorage"
// import { Header } from "@/components/Header"
import { NavLink, Outlet } from "react-router-dom"

export function AppLayout() {
  const [theme, setTheme] = useLocalStorage<Theme>('taskflow:theme', 'dark')
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light': 'dark'))
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <AuthProvider>
        <div>
          <header>
            <h1>Taskflow</h1>
            <nav className="flex gap-4">
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  isActive ? 'text-teal-400 font-semibold' : 'text-slatee-400 hover:text-slate-400'}
              >
                Admin
              </NavLink>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? 'text-teal-400 font-semibold' : 'text-slatee-400 hover:text-slate-400'}
              >
                Tablero
              </NavLink>
              <NavLink
                to="stats"
                className={({ isActive }) =>
                  isActive ? 'text-teal-400 font-semibold' : 'text-slatee-400 hover:text-slate-400'}
              >
                Estadisticas
              </NavLink>
            </nav>  
          </header>
          <main>
            <Outlet />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </ThemeContext.Provider>
  )
} 
