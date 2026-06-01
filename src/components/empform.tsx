import { useState } from 'react'
import type { departamento } from '../types/departamento'
import type { empleado } from '../types/empleado'
import { createemp, updateemp } from '../services/supabase'

type props = {
  deps: departamento[]
  edit: empleado | null
  ondone: () => void
  oncancel: () => void
}

export default function empform({ deps, edit, ondone, oncancel }: props) {
  const [nombre, setnombre] = useState(edit?.nombre ?? '')
  const [puesto, setpuesto] = useState(edit?.puesto ?? '')
  const [salario, setsalario] = useState(edit?.salario?.toString() ?? '')
  const [depid, setdepid] = useState(edit?.departamento_id ?? '')
  const [error, seterror] = useState('')

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    seterror('')

    if (!nombre.trim()) {
      seterror('el nombre es obligatorio')
      return
    }
    if (!puesto.trim()) {
      seterror('el puesto es obligatorio')
      return
    }
    if (!salario || Number(salario) <= 0) {
      seterror('el salario es obligatorio')
      return
    }
    if (!depid) {
      seterror('debes seleccionar un departamento')
      return
    }

    const datos = {
      nombre: nombre.trim(),
      puesto: puesto.trim(),
      salario: Number(salario),
      departamento_id: depid,
    }

    try {
      if (edit) {
        await updateemp(edit.id, datos)
      } else {
        await createemp(datos)
      }
      setnombre('')
      setpuesto('')
      setsalario('')
      setdepid('')
      ondone()
    } catch {
      seterror('error al guardar empleado')
    }
  }

  return (
    <div className="card">
      <h3>{edit ? 'Editar Empleado' : 'Anadir Nuevo Empleado'}</h3>
      <form onSubmit={enviar}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Fernando Garcia"
            value={nombre}
            onChange={(e) => setnombre(e.target.value)}
          />
          <input
            type="text"
            placeholder="Puesto (Ej: Desarrollador)"
            value={puesto}
            onChange={(e) => setpuesto(e.target.value)}
          />
          <input
            type="number"
            placeholder="Salario"
            value={salario}
            onChange={(e) => setsalario(e.target.value)}
            min="0"
          />
          <select value={depid} onChange={(e) => setdepid(e.target.value)}>
            <option value="">Seleccionar Departamento</option>
            {deps.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nombre}
              </option>
            ))}
          </select>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="form-btns">
          <button type="submit" className="btn-prim">
            {edit ? 'Guardar Cambios' : 'Anadir Empleado'}
          </button>
          {edit && (
            <button type="button" className="btn-sec" onClick={oncancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
