import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 09 - Selector de tema
// RESPONSABLE: alumno/a al que se asigne el número 09.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 9,
  titulo: "Selector de tema",
  objetivo: "Permitir elegir entre tres temas visuales (claro, oscuro y azul) en un recuadro.",
  esperado: "Al pulsar cada botón, cambian fondo y texto del panel de ejemplo.",
  pista: "Estado, estilos condicionales y accesibilidad.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function SelectorTema() {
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
