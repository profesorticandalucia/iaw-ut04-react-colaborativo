import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 12 - Generador de iniciales
// RESPONSABLE: alumno/a al que se asigne el número 12.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 12,
  titulo: "Generador de iniciales",
  objetivo: "A partir del nombre y dos apellidos, generar las iniciales en mayúsculas.",
  esperado: "«Ana Pérez López» muestra «APL».",
  pista: "trim(), split(), charAt() y toUpperCase().",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function GeneradorIniciales() {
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
