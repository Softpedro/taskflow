import { useEffect, useRef, useState } from "react";

const ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `Tarea${i + 1}`
}))

interface DemoCardProps{
  title: string
  onSelect: () => void
}

function DemoCard({ title, onSelect }: DemoCardProps) {
  console.log('render', title)
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    ref.current?.animate(
      [{ backgroundColor: '#f43f5e', transform: 'scale(1.06)' }, {}],
      { duration: 500, easing: 'ease-out' }
    )
  })

  return (
    <button ref={ref} onClick={onSelect}>
      {title}
    </button>
  )
}

export function CompilerDemo() {
  
  const [text, setText] = useState('')

  const handleSelect = (id: number) => console.log('seleccionastre', id)

  return (
    <div>
      <h1>React compiler</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-md border border-line px-3 py-2 text-fg"
      />
      <p>Escribiste: {text}</p>
      <div>
        {
          ITEMS.map((item) => (
            <DemoCard key={item.id} title={item.title} onSelect={() => handleSelect(item.id)} />
          ))
        }
      </div>
    </div>
  )


}