import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 19 - Indicador de progreso
// RESPONSABLE: alumno/a al que se asigne el número 19.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 19,
  titulo: "Indicador de progreso",
  objetivo: "Controlar el progreso de una actividad en pasos del 10 %, con botones aumentar, reducir y reiniciar.",
  esperado: "La barra pasa de 0 % a 10 % y hasta 100 %, pero nunca se sale del rango.",
  pista: "useState, barra visual con estilos y atributo aria-valuenow.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function IndicadorProgreso() {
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
