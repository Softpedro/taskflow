import { useAppDispatch, useAppSelector } from '@/store/redux/hooks'
import { hideToast } from '@/store/redux/toastSlice'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export function Toast() {
  const { message, id } = useAppSelector((state) => state.toast)
  const dispatch = useAppDispatch()
  console.log('init toast')
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => dispatch(hideToast()), 2500)
    return () => clearTimeout(t)
  }, [message, dispatch])

  return createPortal(
    <AnimatePresence>
      {message && (
        <motion.div
          key={id}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, type: 'spring' }}
          className='fixed bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-lg shadow-lg'
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}