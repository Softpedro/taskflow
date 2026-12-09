import { useTheme } from "@/context/ThemeContext"
import { NavLink } from "react-router-dom"
import { motion, AnimatePresence } from 'motion/react'
import { cn } from "@/lib/utils"
import { useFiltersStore, type StatusFilter } from "@/store/useFiltersStore"
import { useAuth } from "@/context/AuthContext"

const STATUS_LABEL: Record<StatusFilter, string> = {
  all: 'Todas',
  todo: 'Por hacer',
  in_progress: 'En progreso',
  in_review: 'En revisión',
  done: 'Hechas',
}

const LINKS = [
  {
    to: '/',
    label: 'Tablero',
    end: true
  },
  {
    to: '/stats',
    label: 'Estadisticas',
    end: false
  },
  {
    to: '/admin',
    label: 'Admin',
    end: false
  },
  {
    to: '/compiler',
    label: 'Compiler',
    end: false
  },
]

export const Header = () => {
  const { theme, toggleTheme } = useTheme()
  const status = useFiltersStore((s) => s.status)
  const resetFilters = useFiltersStore((s) => s.reset)
  const { user, logout } = useAuth()

  return (
    <header>
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -90, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
          >
            T
          </motion.div>
          <span className="text-lg font-extrabold tracking-tight">TaskFlow</span>
        </div>
        <nav className="flex items-center gap-1 rounded-full border border-line bg-surface/70 p-1">
          {
            LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className="relative rounded-full px-3 py-1.5 text-sm font-medium"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                        className="absolute inset-0 rounded-full bg-accent shadow-md shadow-accent/30"
                      />
                    )}
                    <span className={cn('relative z-10 transition-colors', isActive ? 'text-white' : 'text-muted hover:text-fg')}>
                      {link.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))
          }
        </nav>


        <AnimatePresence>
          {status !== 'all' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={resetFilters}
              title="Quitar filtros"
              className="cursor-pointer rounded-full  px-3 py-1 text-xs font-semibold text-accent"
            >
              {STATUS_LABEL[status]} X
            </motion.button>
          )}
        </AnimatePresence>
        {
          user && (
            <button
              onClick={logout}
              title={user.email}
              className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted hover:text-fg"
            >
              Salir
            </button>
          )
        }
        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.85 }}
          aria-label="cambiar cuenta"
          className="grid size-10 cursor-pointer place-items-center overflow-hidden rounded-xl border border-line bg-surface text-lg"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ y: -20, rotate: -90, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: 20, rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {theme === 'dark' ? '☾' : '☀'}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  )
}