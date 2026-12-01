import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 07 - Lista de tareas
// RESPONSABLE: alumno/a al que se asigne el número 07.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 7,
  titulo: "Lista de tareas",
  objetivo: "Permitir agregar tareas, marcarlas como completadas y eliminarlas.",
  esperado: "Tras añadir «Estudiar React», aparece en la lista, puede marcarse y borrarse.",
  pista: "useState con array y .map() con keys estables.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ListaTareas() {
  // TODO 1: Completa los datos de identificación en «ficha».
  // TODO 2: Implementa aquí el estado y la lógica que necesites.
  // TODO 3: Sustituye el bloque «pendiente» por tu interfaz funcional.
  return (
    <MarcoActividad ficha={ficha}>
      <div className="pendiente">
        <span aria-hidden="true">🛠️</span>
        <p><strong>Funcionalidad pendiente de desarrollar.</strong></p>
        <p>Tu componente debe cumplir el objetivo descrito arriba y mostrar el resultado esperado.</p>
      </div>
    </MarcoActividad>
  );
}
