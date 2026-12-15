import { useState } from 'react';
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
  nombre: 'Omar',
  apellidos: 'Monroy Quiroz', 
  curso: '2.º ASIR',
};

export default function CronometroEstudio() {
  const [minutos, setMinutos] = useState<number>(0);
  const [aviso, setAviso] = useState<string>('');

  const sumarCinco = () => {
    setMinutos((prev) => prev + 5);
    setAviso('');
  };

  const restarCinco = () => {
    if (minutos === 0) {
      setAviso('No se pueden registrar minutos negativos.');
      return;
    }
    setMinutos((prev) => Math.max(0, prev - 5));
    setAviso('');
  };

  const ponerACero = () => {
    setMinutos(0);
    setAviso('');
  };

  return (
    <MarcoActividad ficha={ficha}>
      <div>
        <p aria-live="polite">
          <strong>Tiempo de estudio:</strong> {minutos} minutos
        </p>

        <div>
          <button type="button" onClick={sumarCinco}>
            +5
          </button>
          <button type="button" onClick={restarCinco}>
            -5
          </button>
          <button type="button" onClick={ponerACero}>
            Poner a 0
          </button>
        </div>

        {aviso && (
          <p role="alert" style={{ color: '#b42318', marginTop: '8px' }}>
            {aviso}
          </p>
        )}
      </div>
    </MarcoActividad>
  );
}