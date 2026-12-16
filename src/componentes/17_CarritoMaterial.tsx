
import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 17 - Carrito de material

const ficha = {
  numero: 17,
  titulo: "Carrito de material",
  objetivo: "Mostrar tres productos escolares con precios fijos y permitir sumar o quitar unidades para calcular un total.",
  esperado: "Al elegir 2 cuadernos a 3 € se suman 6 €; no permitir cantidades negativas.",
  pista: "Estado de cantidades, map(), reduce() y formato de moneda.",
  nombre: 'Juan Ignacio',
  apellidos: 'Lucero Sánchez',
  curso: '2º ASIR',
};

// Productos disponibles
const productos = [
  { id: 1, nombre: 'Cuaderno', precio: 3 },
  { id: 2, nombre: 'Bolígrafo', precio: 1.5 },
  { id: 3, nombre: 'Carpeta', precio: 2.5 },
];

// Formato de moneda en euros
const formatoEuro = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export default function CarritoMaterial() {

  // Estado de las cantidades de los productos
  const [cantidades, setCantidades] = useState<number[]>([0, 0, 0]);

  // Función para añadir unidades
  const sumar = (indice: number) => {
    setCantidades(actuales =>
      actuales.map((cantidad, i) =>
        i === indice ? cantidad + 1 : cantidad
      )
    );
  };

  // Función para quitar unidades
  const restar = (indice: number) => {
    setCantidades(actuales =>
      actuales.map((cantidad, i) =>
        i === indice
          ? Math.max(0, cantidad - 1)
          : cantidad
      )
    );
  };

  // Calcular el precio total del carrito
  const total = productos.reduce(
    (acumulado, producto, indice) =>
      acumulado + producto.precio * cantidades[indice],
    0
  );

  // Calcular las unidades totales
  const unidades = cantidades.reduce(
    (acumulado, cantidad) => acumulado + cantidad,
    0
  );

  return (
    <MarcoActividad ficha={ficha}>
      <div className="carrito-material">

        <h3>🛒 Material escolar</h3>

        <p>Selecciona los productos que necesitas:</p>

        {productos.map((producto, indice) => (
          <div
            key={producto.id}
            className="producto-carrito"
          >
            <div>
              <strong>{producto.nombre}</strong>
              <p>{formatoEuro.format(producto.precio)} / unidad</p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => restar(indice)}
                disabled={cantidades[indice] === 0}
                aria-label={`Quitar ${producto.nombre}`}
              >
                −
              </button>

              <span>{cantidades[indice]}</span>

              <button
                type="button"
                onClick={() => sumar(indice)}
                aria-label={`Añadir ${producto.nombre}`}
              >
                +
              </button>
            </div>

            <strong>
              {formatoEuro.format(
                producto.precio * cantidades[indice]
              )}
            </strong>
          </div>
        ))}

        <div className="resumen-carrito">
          <p>
            Unidades seleccionadas: <strong>{unidades}</strong>
          </p>

          <h3>
            Total: {formatoEuro.format(total)}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setCantidades([0, 0, 0])}
          disabled={unidades === 0}
        >
          Vaciar carrito
        </button>

      </div>
    </MarcoActividad>
  );
}

