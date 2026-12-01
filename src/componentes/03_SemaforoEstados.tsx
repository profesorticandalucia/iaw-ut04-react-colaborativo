import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 03 - Semáforo de estados
// RESPONSABLE: alumno/a al que se asigne el número 03.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 3,
  titulo: "Semáforo de estados",
  objetivo: "Cambiar entre rojo, amarillo y verde mediante botones y mostrar el significado de cada estado.",
  esperado: "El color seleccionado se destaca y aparece «Detente», «Precaución» o «Avanza».",
  pista: "useState, renderizado condicional y className.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function SemaforoEstados() {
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
