import { supabase } from "@/lib/supabase"
import type { Session } from "@supabase/supabase-js"
import { useQueryClient } from "@tanstack/react-query"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Role = 'admin' | 'member' | 'viewer'

interface User { email: string; role: Role }

interface AuthContextValue {
  user: User | null
  loading: boolean                                              // ¿todavía estamos leyendo la sesión guardada?
  login: (email: string, password: string) => Promise<string | null>   // devuelve el error o null
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

// La sesión de Supabase → el User que ya usaba la app
// El rol viene de app_metadata: el usuario NO lo puede modificar
const toUser = (session: Session | null): User | null =>
  session
    ? { email: session.user.email ?? '', role: (session.user.app_metadata.role as Role) ?? 'member' }
    : null

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const qc = useQueryClient()

  useEffect(() => {
    // Avisa al cargar (sesión guardada) y cada vez que alguien entra o sale
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(toUser(session))
      setLoading(false)
    })
    return () => data.subscription.unsubscribe()   // cleanup (la clase de hooks)
  }, [])

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return error ? error.message : null
  }

  const logout = async () => {
    await supabase.auth.signOut()
    qc.clear()   // la despensa de React Query tenía tareas del usuario anterior
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}