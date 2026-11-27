import { useDisclousure } from "@/hooks/useDisclousure"
import { AnimatePresence, motion } from "motion/react"
import { cloneElement, createContext, isValidElement, useContext, useEffect, type ReactElement, type ReactNode } from "react"
import { createPortal } from 'react-dom'
interface ModalContextValue {
  isOpen: boolean
  open: () => void
  close: () => void
}

interface ModalProps {
  children: ReactNode
  open?: boolean
  onOpenChange: (open: boolean) => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

function useModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) {
    throw new Error('no estas dentro del contexto <Modal>')
  }

  return ctx
}


function ModalRoot({ children, open, onOpenChange }: ModalProps) {
  const disclousure = useDisclousure()

  const isControlled = open !== undefined
  const isOpen = isControlled ? open : disclousure.isOpen

  const setOpen = (value: boolean) => {
    if (!isControlled) {
      value ? disclousure.open() : disclousure.close()
    }
    onOpenChange?.(value)
  }
  
  return (
    <ModalContext.Provider
      value={{ isOpen, open: () => setOpen(true), close: () => setOpen(false) }}>
      {children} 
    </ModalContext.Provider>
  )
}

function Trigger({ children, asChild = false }: { children: ReactNode; asChild: boolean }) {
  const { open } = useModal()

  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement<{ onClick?: () => void }>, { onClick: open })
  }
  
  return (
    <button onClick={open} className="px-3 py-1.5 rounded-lg bg-slate-700 text-slatge-100 text-sm">
      {children}
    </button>
  )
}

function Content({ children }: { children: ReactNode }) {
  const { isOpen, close } = useModal()

  // ESC cierra el modal (con su cleanup, clase 4)
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="text-lg font-bold text-slate-100 mb-2">{ children }</h2>
}

function Close({ children }: { children: ReactNode }) {
  const { close } = useModal()
  
  return (
    <button
      onClick={close}
      className="px-3 py-1.5 rounded-lg bg-slate-600 text-slate-200 text-sm"
    >
      {children}
    </button>
  )
}

export const Modal = Object.assign(ModalRoot, {
  Trigger,
  Content,
  Title,
  Close
}) 

