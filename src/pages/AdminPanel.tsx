

console.log('admin panel cargado')

export default function AdminPanel() {
  console.log('admin panel ejecutado')
  console.log('ejecucion pesada')
  return (
    <div className="p-6">
      <h2>Pandel de administracion</h2>
      <p>Solo visible para admins</p>
    </div>
  )
}