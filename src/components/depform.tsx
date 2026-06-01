import { useState } from 'react'
import type { departamento } from '../types/departamento'
import { createdep, updatedep } from '../services/supabase'

type props = {
  edit: departamento | null
  ondone: () => void
  oncancel: () => void
}

export default function depform({ edit, ondone, oncancel }: props) {
  const [nombre, setnombre] = useState(edit?.nombre ?? '')
  const [ubicacion, setubicacion] = useState(edit?.ubicacion ?? '')
  const [error, seterror] = useState('')

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    seterror('')

    if (!nombre.trim()) {
      seterror('el nombre es obligatorio')
      return
    }

    try {
      if (edit) {
        await updatedep(edit.id, { nombre: nombre.trim(), ubicacion: ubicacion.trim() })
      } else {
        await createdep({ nombre: nombre.trim(), ubicacion: ubicacion.trim() })
      }
      setnombre('')
      setubicacion('')
      ondone()
    } catch (err) {
      seterror('error al guardar departamento')
    }
  }

  return (
    <div className="card">
      <h3>{edit ? 'Editar Departamento' : 'Anadir Nuevo Departamento'}</h3>
      <form onSubmit={enviar}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Nombre del Departamento"
            value={nombre}
            onChange={(e) => setnombre(e.target.value)}
          />
          <input
            type="text"
            placeholder="Ubicacion (Ej: Piso 3)"
            value={ubicacion}
            onChange={(e) => setubicacion(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <div className="form-btns">
          <button type="submit" className="btn-prim">
            {edit ? 'Guardar Cambios' : 'Anadir Departamento'}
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
