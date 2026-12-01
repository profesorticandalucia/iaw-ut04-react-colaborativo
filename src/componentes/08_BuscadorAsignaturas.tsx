import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 08 - Buscador de asignaturas
// RESPONSABLE: alumno/a al que se asigne el número 08.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 8,
  titulo: "Buscador de asignaturas",
  objetivo: "Filtrar en tiempo real una lista fija de asignaturas según el texto introducido.",
  esperado: "Escribir «web» muestra «Implantación de Aplicaciones Web» y «Desarrollo Web».",
  pista: "Array fijo, filter(), includes() y renderizado de listas.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function BuscadorAsignaturas() {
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
