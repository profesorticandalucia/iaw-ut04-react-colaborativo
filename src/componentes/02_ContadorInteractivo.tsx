import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 02 - Contador interactivo
// RESPONSABLE: alumno/a al que se asigne el número 02.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 2,
  titulo: "Contador interactivo",
  objetivo: "Crear un contador con botones para aumentar, disminuir y reiniciar, sin permitir números negativos.",
  esperado: "Mostrar 0 al inicio; «+» suma, «−» resta hasta 0 y «Reiniciar» devuelve 0.",
  pista: "useState y tres manejadores de evento.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ContadorInteractivo() {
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
