import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 10 - Encuesta rápida
// RESPONSABLE: alumno/a al que se asigne el número 10.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 10,
  titulo: "Encuesta rápida",
  objetivo: "Permitir votar por una de tres herramientas (GitHub, VS Code o React) y mostrar votos acumulados.",
  esperado: "Cada clic suma un voto y muestra los totales; un botón reinicia la encuesta.",
  pista: "Estado de objeto y actualización inmutable.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function EncuestaRapida() {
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
