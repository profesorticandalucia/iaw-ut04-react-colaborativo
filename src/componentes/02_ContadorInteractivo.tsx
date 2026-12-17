import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 02 - Contador interactivo
// RESPONSABLE: alumno/a al que se asigne el número 02.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 2,
  titulo: "Contador interactivo",
  objetivo: "Crear un contador con botones para aumentar, disminuir y reiniciar, sin permitir números negativos.",
  esperado: "Mostrar 0 al inicio; «+» suma, «−» resta hasta 0 y «Reiniciar» devuelve 0.",
  pista: "useState y tres manejadores de evento.",
  nombre: 'Juan Carlos', // TODO: escribe tu nombre
  apellidos: 'Sucuzhañay Gualoto', // TODO: escribe tus dos apellidos
  curso: '2.º ASIR', // TODO: por ejemplo, "2.º ASIR"
};

export default function ContadorInteractivo() {
  const [contador, setContador] = useState(0);

  const aumentar = () => setContador((valor) => valor + 1);
  const disminuir = () => setContador((valor) => Math.max(0, valor - 1));
  const reiniciar = () => setContador(0);

  return (
    <MarcoActividad ficha={ficha}>
      <div style={{ textAlign: 'center' }}>
        <p aria-live="polite">
          Valor actual: <strong style={{ fontSize: '2rem' }}>{contador}</strong>
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={disminuir}
            disabled={contador === 0}
            aria-label="Disminuir"
          >
            −
          </button>
          <button type="button" onClick={aumentar} aria-label="Aumentar">
            +
          </button>
          <button type="button" onClick={reiniciar}>
            Reiniciar
          </button>
        </div>
      </div>
    </MarcoActividad>
  );
}
