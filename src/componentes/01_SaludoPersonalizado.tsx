import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 01 - Saludo personalizado
// RESPONSABLE: alumno/a al que se asigne el número 01.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 1,
  titulo: "Saludo personalizado",
  objetivo: "Introducir un nombre y mostrar un saludo que incluya ese nombre.",
  esperado: "Campo de nombre, botón «Saludar» y mensaje «Hola, Ana. ¡Bienvenida al portal!».",
  pista: "useState para guardar el texto y evento onClick.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function SaludoPersonalizado() {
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
