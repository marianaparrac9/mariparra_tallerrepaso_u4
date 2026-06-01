import type { empleadocondep } from '../types/empleado'
import type { empleado } from '../types/empleado'
import { deleteemp } from '../services/supabase'

type props = {
  emps: empleadocondep[]
  onedit: (emp: empleado) => void
  ondone: () => void
}

function fmtsal(n: number) {
  return '$' + n.toLocaleString('es-CO')
}

export default function emplist({ emps, onedit, ondone }: props) {
  async function borrar(id: string) {
    if (!confirm('seguro que quieres eliminar este empleado?')) return
    try {
      await deleteemp(id)
      ondone()
    } catch {
      alert('error al eliminar empleado')
    }
  }

  return (
    <div className="card tabla-wrap">
      <table>
        <thead>
          <tr>
            <th>NOMBRE</th>
            <th>PUESTO</th>
            <th>DEPARTAMENTO</th>
            <th>SALARIO</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {emps.length === 0 && (
            <tr>
              <td colSpan={5} className="vacio">
                no hay empleados
              </td>
            </tr>
          )}
          {emps.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.nombre}</td>
              <td>{emp.puesto}</td>
              <td>{emp.departamentos?.nombre ?? '-'}</td>
              <td>{fmtsal(emp.salario)}</td>
              <td className="acciones">
                <button type="button" className="btn-edit" onClick={() => onedit(emp)}>
                  Editar
                </button>
                <button type="button" className="btn-del" onClick={() => borrar(emp.id)}>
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
