import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 06 - Calculadora de IVA
// RESPONSABLE: alumno/a al que se asigne el número 06.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 6,
  titulo: "Calculadora de IVA",
  objetivo: "Calcular precio final a partir de un importe base y un IVA seleccionable del 4 %, 10 % o 21 %.",
  esperado: "Precio 100 € e IVA 21 % producen 121,00 €; mostrar también el impuesto.",
  pista: "select, cálculos, toFixed(2) y validación.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function CalculadoraIVA() {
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
