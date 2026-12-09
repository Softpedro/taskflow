import { useAuth } from "@/context/AuthContext"
import { Button } from "@/ui/Button"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Navigate, useLocation } from "react-router-dom"

interface LoginState {
  error: string | null
  email: string   // para no perder lo que escribió si falla (trampa 2 de React 19)
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Entrando…' : 'Entrar'}
    </Button>
  )
}

export function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: Location })?.from?.pathname ?? '/'

  // La misma Action de la clase de React 19, ahora contra Supabase Auth
  const [state, loginAction] = useActionState<LoginState, FormData>(
    async (_prev, formData) => {
      const email = String(formData.get('email') ?? '')
      const password = String(formData.get('password') ?? '')
      const error = await login(email, password)
      return { error: error ? 'Email o contraseña incorrectos' : null, email }
    },
    { error: null, email: '' },
  )

  // Si ya hay sesión (o el login salió bien), nos vamos a donde quería ir
  if (user) return <Navigate to={from} replace />

  return (
    <form action={loginAction} className="mx-auto max-w-sm space-y-3">
      <h2 className="text-lg font-bold">Iniciar sesión</h2>
      <input
        key={state.email}
        name="email"
        type="email"
        defaultValue={state.email}
        placeholder="test@taskflow.com"
        required
        className="w-full rounded-md border border-line bg-surface px-3 py-2 text-fg"
      />
      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        required
        className="w-full rounded-md border border-line bg-surface px-3 py-2 text-fg"
      />
      <SubmitButton />
      {state.error && <p className="text-sm text-rose-400">⚠ {state.error}</p>}
    </form>
  )
}