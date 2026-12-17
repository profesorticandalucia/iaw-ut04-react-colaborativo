import { useState } from 'react';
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
  nombre: 'Luis Miguel',
  apellidos: 'Angamarca Jaya',
  curso: '2.º ASIR',
};

// Límites del rango y tamaño de cada paso.
const MINIMO = 0;
const MAXIMO = 100;
const PASO = 10;

export default function IndicadorProgreso() {
  // Estado: porcentaje actual del progreso.
  const [progreso, setProgreso] = useState<number>(MINIMO);

  // Suma un paso sin pasar del máximo.
  // Se parte del valor anterior (actual) para que cada pulsación cuente aunque se pulse muy rápido.
  function aumentar() {
    setProgreso((actual) => Math.min(actual + PASO, MAXIMO));
  }

  // Resta un paso sin bajar del mínimo.
  function reducir() {
    setProgreso((actual) => Math.max(actual - PASO, MINIMO));
  }

  // Vuelve al valor inicial.
  function reiniciar() {
    setProgreso(MINIMO);
  }

  return (
    <MarcoActividad ficha={ficha}>
      <p style={{ fontSize: '1.2rem', fontWeight: 700, margin: '4px 0' }}>
        Progreso: {progreso} %
      </p>

      {/* Barra exterior (fondo) con los atributos de accesibilidad */}
      <div
        role="progressbar"
        aria-label="Progreso de la actividad"
        aria-valuenow={progreso}
        aria-valuemin={MINIMO}
        aria-valuemax={MAXIMO}
        style={{
          height: '24px',
          background: '#e3e9f3',
          border: '1px solid #c3cfe0',
          borderRadius: '12px',
          overflow: 'hidden',
          margin: '8px 0 12px',
        }}
      >
        {/* Barra interior: su anchura es el porcentaje del estado */}
        <div
          style={{
            width: `${progreso}%`,
            height: '100%',
            // Azul mientras avanza y verde al completarse.
            background: progreso === MAXIMO ? '#2e9d55' : '#245aa0',
            transition: 'width 0.3s ease, background 0.3s ease',
            color: 'white',
            fontSize: '0.85rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Al llegar al máximo, la barra muestra «Completado» */}
          {progreso === MAXIMO && 'Completado'}
        </div>
      </div>

      <button type="button" onClick={reducir}>Reducir 10 %</button>
      <button type="button" onClick={aumentar}>Aumentar 10 %</button>
      <button type="button" onClick={reiniciar}>Reiniciar</button>
    </MarcoActividad>
  );
}
