import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 18 - Agenda semanal
// RESPONSABLE: alumno/a al que se asigne el número 18.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 18,
  titulo: "Agenda semanal",
  objetivo: "Seleccionar un día de lunes a viernes y mostrar una actividad de aula predefinida.",
  esperado: "Al seleccionar lunes, muestra su actividad; cada día muestra un texto diferente.",
  pista: "select, objeto de datos y renderizado condicional.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function AgendaSemanal() {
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
