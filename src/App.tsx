import { useState } from 'react';
import SaludoPersonalizado from './componentes/01_SaludoPersonalizado';
import ContadorInteractivo from './componentes/02_ContadorInteractivo';
import SemaforoEstados from './componentes/03_SemaforoEstados';
import CalculadoraSencilla from './componentes/04_CalculadoraSencilla';
import ConversorTemperatura from './componentes/05_ConversorTemperatura';
import CalculadoraIVA from './componentes/06_CalculadoraIVA';
import ListaTareas from './componentes/07_ListaTareas';
import BuscadorAsignaturas from './componentes/08_BuscadorAsignaturas';
import SelectorTema from './componentes/09_SelectorTema';
import EncuestaRapida from './componentes/10_EncuestaRapida';
import CalculadoraMedia from './componentes/11_CalculadoraMedia';
import GeneradorIniciales from './componentes/12_GeneradorIniciales';
import ControlAsistencia from './componentes/13_ControlAsistencia';
import CronometroEstudio from './componentes/14_CronometroEstudio';
import TablaMultiplicar from './componentes/15_TablaMultiplicar';
import ValidadorClave from './componentes/16_ValidadorClave';
import CarritoMaterial from './componentes/17_CarritoMaterial';
import AgendaSemanal from './componentes/18_AgendaSemanal';
import IndicadorProgreso from './componentes/19_IndicadorProgreso';
import ClasificadorEdad from './componentes/20_ClasificadorEdad';

// Estos 20 componentes están importados desde el principio.
// El alumnado NO necesita editar App.tsx para que su trabajo sea visible.
const actividades = [
  { id: 1, nombre: "Saludo personalizado", componente: SaludoPersonalizado },
  { id: 2, nombre: "Contador interactivo", componente: ContadorInteractivo },
  { id: 3, nombre: "Semáforo de estados", componente: SemaforoEstados },
  { id: 4, nombre: "Calculadora básica", componente: CalculadoraSencilla },
  { id: 5, nombre: "Conversor de temperatura", componente: ConversorTemperatura },
  { id: 6, nombre: "Calculadora de IVA", componente: CalculadoraIVA },
  { id: 7, nombre: "Lista de tareas", componente: ListaTareas },
  { id: 8, nombre: "Buscador de asignaturas", componente: BuscadorAsignaturas },
  { id: 9, nombre: "Selector de tema", componente: SelectorTema },
  { id: 10, nombre: "Encuesta rápida", componente: EncuestaRapida },
  { id: 11, nombre: "Media de calificaciones", componente: CalculadoraMedia },
  { id: 12, nombre: "Generador de iniciales", componente: GeneradorIniciales },
  { id: 13, nombre: "Registro de asistencia", componente: ControlAsistencia },
  { id: 14, nombre: "Temporizador manual de estudio", componente: CronometroEstudio },
  { id: 15, nombre: "Tabla de multiplicar", componente: TablaMultiplicar },
  { id: 16, nombre: "Validador de contraseña", componente: ValidadorClave },
  { id: 17, nombre: "Carrito de material", componente: CarritoMaterial },
  { id: 18, nombre: "Agenda semanal", componente: AgendaSemanal },
  { id: 19, nombre: "Indicador de progreso", componente: IndicadorProgreso },
  { id: 20, nombre: "Clasificador de edades", componente: ClasificadorEdad },
];

export default function App() {
  const [filtro, setFiltro] = useState('');
  const [vista, setVista] = useState<'todas' | 'una'>('todas');
  const [seleccion, setSeleccion] = useState('1');
  const visibles = actividades.filter((a) => {
    const coincide = `${String(a.id).padStart(2, '0')} ${a.nombre}`.toLowerCase().includes(filtro.toLowerCase());
    return coincide && (vista === 'todas' || String(a.id) === seleccion);
  });

  return (
    <main className="contenedor">
      <header className="portada">
        <p className="etiqueta">IAW · UT.04 · React + TypeScript</p>
        <h1>Portal colaborativo del aula</h1>
        <p>Un proyecto común, 20 responsables y 20 componentes independientes. El contenido de cada tarjeta aparece en cuanto se implementa su componente.</p>
        <div className="estadisticas"><span>20 componentes precargados</span><span>Un único repositorio</span><span>Integración mediante Pull Request</span></div>
      </header>
      <section className="barra-herramientas" aria-label="Navegación por componentes">
        <label>Visualización
          <select value={vista} onChange={(e) => setVista(e.target.value as 'todas' | 'una')}>
            <option value="todas">Ver todos</option><option value="una">Ver un componente</option>
          </select>
        </label>
        {vista === 'una' && <label>Selecciona alumno/componente
          <select value={seleccion} onChange={(e) => setSeleccion(e.target.value)}>
            {actividades.map((a) => <option key={a.id} value={a.id}>{String(a.id).padStart(2, '0')} · {a.nombre}</option>)}
          </select>
        </label>}
        <label>Buscar por número o título
          <input type="search" value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder="Ej. 07 o tareas" />
        </label>
      </section>
      <p className="contador-resultados" role="status">Se muestran {visibles.length} de 20 componentes.</p>
      <div className="rejilla">
        {visibles.map((a) => { const Componente = a.componente; return <Componente key={a.id} />; })}
      </div>
      {visibles.length === 0 && <p>No hay componentes que coincidan con el filtro.</p>}
      <footer>Proyecto educativo · IAW UT.04 · 2.º ASIR · Trabajo en equipo con React y GitHub</footer>
    </main>
  );
}
