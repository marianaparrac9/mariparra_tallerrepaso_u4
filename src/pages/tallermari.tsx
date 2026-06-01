import { useEffect, useState } from "react";
import type { departamento } from "../types/departamento";
import type { empleado, empleadocondep } from "../types/empleado";
import { getdeps, getemps } from "../services/supabase";
import Empform from "../components/empform";
import Emplist from "../components/emplist";
import Depform from "../components/depform";
import Deplist from "../components/deplist";

export default function tallermari() {
  const [deps, setdeps] = useState<departamento[]>([]);
  const [emps, setemps] = useState<empleadocondep[]>([]);
  const [editemp, seteditemp] = useState<empleado | null>(null);
  const [editdep, seteditdep] = useState<departamento | null>(null);

  async function cargar() {
    const [listaDeps, listaEmps] = await Promise.all([getdeps(), getemps()]);
    setdeps(listaDeps);
    setemps(listaEmps);
  }

  useEffect(() => {
    cargar();
  }, []);

  function done() {
    seteditemp(null);
    seteditdep(null);
    cargar();
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Gestion Empresarial mari :D</h1>
        <nav className="nav">
          <a href="#empleados">Empleados</a>
          <a href="#departamentos">Departamentos</a>
        </nav>
      </header>

      <main className="main">
        <section id="empleados" className="seccion">
          <h2 className="titulo">Gestion de Empleados :3</h2>
          <Empform
            key={editemp?.id ?? "nuevo-emp"}
            deps={deps}
            edit={editemp}
            ondone={done}
            oncancel={() => seteditemp(null)}
          />
          <Emplist emps={emps} onedit={seteditemp} ondone={cargar} />
        </section>

        <section id="departamentos" className="seccion">
          <h2 className="titulo">Gestion de Departamentos :d</h2>
          <Depform
            key={editdep?.id ?? "nuevo-dep"}
            edit={editdep}
            ondone={done}
            oncancel={() => seteditdep(null)}
          />
          <Deplist deps={deps} onedit={seteditdep} ondone={cargar} />
        </section>
      </main>
    </div>
  );
}
