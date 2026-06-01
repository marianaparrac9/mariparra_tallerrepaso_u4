export type empleado = {
  id: string
  nombre: string
  puesto: string
  salario: number
  departamento_id: string | null
}

export type empleadocondep = empleado & {
  departamentos: { nombre: string } | null
}
