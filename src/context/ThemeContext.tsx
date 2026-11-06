import { createContext, useContext } from "react";

export type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const ctx = useContext(ThemeContext)

  if(!ctx) throw new Error('useTheme debe usarse dentro de su contexto <ThemeContext>')
  return ctx;
}