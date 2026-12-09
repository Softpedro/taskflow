-- ══════════════════════════════════════════════════════════
-- TaskFlow · Supabase (Clase 13)
-- Pegar TODO en: Supabase → SQL Editor → New query → Run
-- Requisito: haber creado ANTES el usuario de prueba
--   Authentication → Users → Add user → Create new user
--   Email: test@taskflow.com · Password: 12345678 · ✓ Auto Confirm User
-- ══════════════════════════════════════════════════════════

-- ══ TASKS ═════════════════════════════════════════════════
-- Las mismas columnas que la interface Task del frontend
-- (id, title, description, status, priority, completed) + el dueño
create table tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null check (char_length(title) between 3 and 80),
  description text,
  status text not null default 'todo'
    check (status in ('todo', 'in_progress', 'in_review', 'done')),
  priority text not null default 'medium'
    check (priority in ('urgent', 'high', 'medium', 'low')),
  completed boolean not null default false,
  -- default auth.uid(): el frontend NO manda user_id, Supabase lo pone solo
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz default now()
);

-- ══ PERMISO DE API ════════════════════════════════════════
-- Solo los usuarios LOGUEADOS pueden usar la tabla desde la app.
-- (Si al crear el proyecto quedó marcado "Grant API access to new tables
-- automatically", esta línea no cambia nada; si lo desmarcaste, es obligatoria)
grant select, insert, update, delete on public.tasks to authenticated;

-- ══ ROW LEVEL SECURITY ════════════════════════════════════
-- Con RLS activo, la tabla está CERRADA para todos…
alter table tasks enable row level security;

-- …y cada policy abre una puerta: solo para usuarios logueados
-- y solo sobre SUS propias filas (auth.uid() = user_id)
create policy "users can view own tasks"
  on tasks for select to authenticated
  using (auth.uid() = user_id);

create policy "users can create tasks"
  on tasks for insert to authenticated
  with check (auth.uid() = user_id);

create policy "users can update own tasks"
  on tasks for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users can delete own tasks"
  on tasks for delete to authenticated
  using (auth.uid() = user_id);

-- ══ DATOS DE PRUEBA ═══════════════════════════════════════
-- Busca el id del usuario de prueba por su email: no hay que copiar UUIDs
insert into tasks (title, description, status, priority, completed, user_id)
select t.title, t.description, t.status, t.priority, t.completed, u.id
from auth.users u
cross join (values
  ('Diseñar wireframes', 'Pantallas del tablero y del detalle', 'todo', 'high', false),
  ('Configurar Vite', null, 'in_progress', 'urgent', false),
  ('Conectar Supabase', 'Tabla tasks + RLS + login real', 'in_review', 'medium', false),
  ('Escribir el README', 'Instrucciones de instalación y variables de entorno', 'done', 'low', true)
) as t(title, description, status, priority, completed)
where u.email = 'test@taskflow.com';

-- ══ ROL DEL USUARIO DE PRUEBA ═════════════════════════════
-- La app lee el rol de app_metadata (el usuario NO lo puede cambiar).
-- Con 'admin' entra a /admin; sin esto, la app lo trata como 'member'.
update auth.users
set raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
where email = 'test@taskflow.com';
