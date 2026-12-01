import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 05 - Conversor de temperatura
// RESPONSABLE: alumno/a al que se asigne el número 05.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 5,
  titulo: "Conversor de temperatura",
  objetivo: "Convertir grados Celsius a Fahrenheit y permitir limpiar el formulario.",
  esperado: "Para 0 °C aparece 32 °F; para 100 °C aparece 212 °F.",
  pista: "useState, formularios y expresión F = C × 9/5 + 32.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ConversorTemperatura() {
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
