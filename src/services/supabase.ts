import { createClient } from '@supabase/supabase-js'
import type { departamento } from '../types/departamento'
import type { empleado, empleadocondep } from '../types/empleado'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(url, key)

export async function getdeps(): Promise<departamento[]> {
  const { data, error } = await supabase
    .from('departamentos')
    .select('*')
    .order('nombre')

  if (error) throw error
  return data ?? []
}

export async function createdep(dep: { nombre: string; ubicacion: string }) {
  const { data, error } = await supabase
    .from('departamentos')
    .insert(dep)
    .select()
    .single()

  if (error) throw error
  return data as departamento
}

export async function updatedep(id: string, dep: { nombre: string; ubicacion: string }) {
  const { data, error } = await supabase
    .from('departamentos')
    .update(dep)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as departamento
}

export async function deletedep(id: string) {
  const { error } = await supabase.from('departamentos').delete().eq('id', id)
  if (error) throw error
}

export async function getemps(): Promise<empleadocondep[]> {
  const { data, error } = await supabase
    .from('empleados')
    .select('*, departamentos(nombre)')
    .order('nombre')

  if (error) throw error
  return (data ?? []) as empleadocondep[]
}

export async function createemp(emp: {
  nombre: string
  puesto: string
  salario: number
  departamento_id: string
}) {
  const { data, error } = await supabase
    .from('empleados')
    .insert(emp)
    .select()
    .single()

  if (error) throw error
  return data as empleado
}

export async function updateemp(
  id: string,
  emp: { nombre: string; puesto: string; salario: number; departamento_id: string }
) {
  const { data, error } = await supabase
    .from('empleados')
    .update(emp)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as empleado
}

export async function deleteemp(id: string) {
  const { error } = await supabase.from('empleados').delete().eq('id', id)
  if (error) throw error
}
