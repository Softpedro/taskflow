import { useAuth, type Role } from "@/context/AuthContext"
import { useLocation, useNavigate } from "react-router-dom"

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as {from?: Location})?.from?.pathname ?? '/'

  const entrar = (role: Role) => {
    login('Pedro', role)
    navigate(from, {replace: true})
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-100">Iniciar sesion</h2>
      <div className="flex gap-2">
        <button
          onClick={() => entrar('admin')}
          className="rounded-md bg-teal-600 px-3 py-2 text-sm"
        >
          Entrar como ADMIN
        </button>
        <button
          onClick={() => entrar('member')}
          className="rounded-md bg-teal-600 px-3 py-2 text-sm"
        >
          Entrar como MEMBER
        </button>
        <button
          onClick={() => entrar('viewer')}
          className="rounded-md bg-teal-600 px-3 py-2 text-sm"
        >
          Entrar como VIEWER
        </button>
      </div>
    </div>
  )
}