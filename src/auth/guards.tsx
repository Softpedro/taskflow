import { useAuth, type Role } from "@/context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";


export function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if(loading) return <p className="animate-pulse text-muted">Verificando sesion ...</p>
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  
  return <Outlet />
}


export function RequireRole({ role }: {role: Role}) {
  const { user, loading } = useAuth()
  if(loading) return <p className="animate-pulse text-muted">Verificando sesion ...</p>
  if(!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to='/' replace />
  
  return <Outlet />
}