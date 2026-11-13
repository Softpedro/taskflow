import { useDisclousure } from "@/hooks/useDisclousure"
import { cloneElement, createContext, isValidElement, useContext, type ReactElement, type ReactNode } from "react"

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
  if (!isOpen) return null
  
  return (
    <div
      className="fixed inset-0 bg-black/60 fleex items-center justify-center z-50"
      onClick={close}
    >
      <div
        className="bg-slate-800 rounded-xl p-6 w-full max-w-md shadow-xl"
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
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

