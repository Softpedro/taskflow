import { useTheme } from "@/context/ThemeContext"


export const Header = () => {
  // const [now, setNow] = useState(new Date())
  // useEffect(() => {
  //   console.log('intervalo creado')
  //   const id = setInterval(() => {
  //     console.log('tic... tac...')
  //     setNow(new Date())
  //   }, 1000)

  //   return () => {
  //     console.log('clean')
  //     clearInterval(id)
  //   }
  // }, [])

  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex items-center justify-between py-4">
      <h1>Taskflow</h1>
      <button
        onClick={toggleTheme}
        className="rounded-md border border-slate-300 px-3 py-1 text-sm dark:bg-black cursor-pointer"
        aria-label="Cambiar Tema"
      >
        {theme === 'dark' ? 'D' : 'L'}
      </button>
    </header>
  )




  // return <p className="text-3xl font-bold underline text-red-500">
  //   {now.toLocaleTimeString()}
  // </p>
}