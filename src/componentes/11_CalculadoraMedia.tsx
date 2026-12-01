import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 11 - Media de calificaciones
// RESPONSABLE: alumno/a al que se asigne el número 11.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 11,
  titulo: "Media de calificaciones",
  objetivo: "Recibir tres notas entre 0 y 10 y calcular la media y si está aprobada.",
  esperado: "Con 6, 8 y 7 muestra media 7,00 y «Aprobado»; validar el rango.",
  pista: "Inputs numéricos, validación y condicionales.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function CalculadoraMedia() {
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
