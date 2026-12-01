import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 14 - Temporizador manual de estudio
// RESPONSABLE: alumno/a al que se asigne el número 14.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 14,
  titulo: "Temporizador manual de estudio",
  objetivo: "Mostrar minutos de estudio y permitir añadir 5 minutos, restar 5 y poner a cero. No usar temporizadores automáticos.",
  esperado: "Tras dos pulsaciones en «+5» aparece «10 minutos»; no aceptar negativos.",
  pista: "Estado numérico y control de límites.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function CronometroEstudio() {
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
