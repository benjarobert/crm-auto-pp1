import { supabase } from '../lib/supabase'

export default async function Home() {
  const { data, error } = await supabase.from('vehiculos').select('*')

  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <h1>Vehículos cargados: {data.length}</h1>
      <ul>
        {data.map((v) => (
          <li key={v.id}>{v.marca} {v.modelo} - {v.anio}</li>
        ))}
      </ul>
    </div>
  )
}