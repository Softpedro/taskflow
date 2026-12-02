import { Footer } from "@/components/Footer/Footer"
import { Header } from "@/components/Header"
import { Toast } from "@/components/Toast"
import { AuthProvider } from "@/context/AuthContext"
import { ThemeContext, type Theme } from "@/context/ThemeContext"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { motion, MotionConfig } from 'motion/react'
// import { Header } from "@/components/Header"
import { Outlet } from "react-router-dom"

export function AppLayout() {
  const [theme, setTheme] = useLocalStorage<Theme>('taskflow:theme', 'dark')
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light': 'dark'))
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <AuthProvider>
        <MotionConfig reducedMotion="user">
          <div>
            <Header />
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="mx-auto max-w-3xl px-4 py-8"
            >
              <Outlet />
            </motion.main>
            <Footer />
            <Toast />
          </div>
        </MotionConfig>
      </AuthProvider>
    </ThemeContext.Provider>
  )
} 
