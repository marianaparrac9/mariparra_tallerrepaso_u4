import type { departamento } from '../types/departamento'
import { deletedep } from '../services/supabase'

type props = {
  deps: departamento[]
  onedit: (dep: departamento) => void
  ondone: () => void
}

export default function deplist({ deps, onedit, ondone }: props) {
  async function borrar(id: string) {
    if (!confirm('seguro que quieres eliminar este departamento?')) return
    try {
      await deletedep(id)
      ondone()
    } catch {
      alert('error al eliminar departamento')
    }
  }

  return (
    <div className="card tabla-wrap">
      <table>
        <thead>
          <tr>
            <th>NOMBRE</th>
            <th>UBICACION</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {deps.length === 0 && (
            <tr>
              <td colSpan={3} className="vacio">
                no hay departamentos
              </td>
            </tr>
          )}
          {deps.map((dep) => (
            <tr key={dep.id}>
              <td>{dep.nombre}</td>
              <td>{dep.ubicacion ?? '-'}</td>
              <td className="acciones">
                <button type="button" className="btn-edit" onClick={() => onedit(dep)}>
                  Editar
                </button>
                <button type="button" className="btn-del" onClick={() => borrar(dep.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
