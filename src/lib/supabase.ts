import { createClient } from '@supabase/supabase-js'

// Las dos llaves PÚBLICAS del proyecto (Supabase → Project Settings → API)
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  throw new Error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en el .env')
}

// Un solo cliente para toda la app: base de datos + login
export const supabase = createClient(url, key)