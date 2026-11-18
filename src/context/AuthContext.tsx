import { createContext, useContext, useState, type ReactNode } from "react"

export type Role = 'admin' | 'member' | 'viewer'

interface User { name: string; role: Role }

interface AuthContextValue {
  user: User | null
  login: (name: string, role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const login = (name: string, role: Role) => setUser({ name, role })
  const logout = () => setUser(null)
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}