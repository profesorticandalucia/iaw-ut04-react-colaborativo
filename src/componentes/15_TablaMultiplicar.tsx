import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 15 - Tabla de multiplicar
// RESPONSABLE: alumno/a al que se asigne el número 15.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 15,
  titulo: "Tabla de multiplicar",
  objetivo: "Solicitar un entero de 1 a 10 y generar su tabla desde ×1 hasta ×10.",
  esperado: "Para 3 muestra «3 × 1 = 3» hasta «3 × 10 = 30».",
  pista: "Array.from(), .map(), validación y JSX.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function TablaMultiplicar() {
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
