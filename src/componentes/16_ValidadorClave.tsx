import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 16 - Validador de contraseña
// RESPONSABLE: alumno/a al que se asigne el número 16.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 16,
  titulo: "Validador de contraseña",
  objetivo: "Comprobar una contraseña según longitud mínima 8, presencia de número y mayúscula (sin guardar ni enviar datos).",
  esperado: "«React2026» cumple los tres criterios; «abc» no los cumple.",
  pista: "Condicionales, expresiones regulares y lista de criterios.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ValidadorClave() {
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
