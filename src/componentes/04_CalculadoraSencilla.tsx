import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 04 - Calculadora básica
// RESPONSABLE: alumno/a al que se asigne el número 04.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 4,
  titulo: "Calculadora básica",
  objetivo: "Recoger dos números y permitir sumarlos, restarlos, multiplicarlos y dividirlos.",
  esperado: "Con 8 y 2, la división muestra 4; si el divisor es 0, se muestra un error.",
  pista: "Inputs controlados, Number() y control de casos especiales.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function CalculadoraSencilla() {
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
