import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 13 - Registro de asistencia
// RESPONSABLE: alumno/a al que se asigne el número 13.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 13,
  titulo: "Registro de asistencia",
  objetivo: "Registrar presentes y ausentes a partir de un total fijo de 20 y mostrar el porcentaje de asistencia.",
  esperado: "Si hay 16 presentes, aparece 4 ausentes y 80 % de asistencia.",
  pista: "Estado numérico, límites entre 0 y 20 y cálculo porcentual.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ControlAsistencia() {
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
