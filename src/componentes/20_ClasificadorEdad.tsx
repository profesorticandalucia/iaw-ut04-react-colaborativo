import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 20 - Clasificador de edades
// RESPONSABLE: alumno/a al que se asigne el número 20.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 20,
  titulo: "Clasificador de edades",
  objetivo: "Introducir una edad (0 a 120) e indicar si corresponde a menor (0–17) o persona adulta (18+).",
  esperado: "Con 16 muestra «Menor de edad»; con 20 muestra «Persona adulta».",
  pista: "Validación numérica, estado y condicionales.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function ClasificadorEdad() {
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
