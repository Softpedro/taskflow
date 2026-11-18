import { useAuth, type Role } from "@/context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";


export function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  
  return <Outlet />
}


export function RequireRole({ role }: {role: Role}) {
  const { user } = useAuth()
  if(!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to='/' replace />
  
  return <Outlet />
}