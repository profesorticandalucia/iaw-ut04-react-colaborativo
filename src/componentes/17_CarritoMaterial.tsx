import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 17 - Carrito de material
// RESPONSABLE: alumno/a al que se asigne el número 17.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 17,
  titulo: "Carrito de material",
  objetivo: "Mostrar tres productos escolares con precios fijos y permitir sumar o quitar unidades para calcular un total.",
  esperado: "Al elegir 2 cuadernos a 3 € se suman 6 €; no permitir cantidades negativas.",
  pista: "Estado de cantidades, map(), reduce() y formato de moneda.",
  nombre: '', // TODO: escribe tu nombre
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '', // TODO: por ejemplo, "2.º ASIR"
};

export default function CarritoMaterial() {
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
