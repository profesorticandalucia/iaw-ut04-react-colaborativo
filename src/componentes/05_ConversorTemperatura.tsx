import { useState, type FormEvent } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 05 - Conversor de temperatura
// RESPONSABLE: alumno/a al que se asigne el número 05.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 5,
  titulo: "Conversor de temperatura",
  objetivo: "Convertir grados Celsius a Fahrenheit y permitir limpiar el formulario.",
  esperado: "Para 0 °C aparece 32 °F; para 100 °C aparece 212 °F.",
  pista: "useState, formularios y expresión F = C × 9/5 + 32.",
  nombre: 'Edgaras', // TODO: escribe tu nombre
  apellidos: 'Steponaitis', // TODO: escribe tus dos apellidos
  curso: '2º ASIR', // TODO: por ejemplo, "2.º ASIR"
};

// Fórmula del enunciado: F = C × 9/5 + 32
function celsiusAFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}

function redondear(valor: number): number {
  return Math.round(valor * 100) / 100;
}

export default function ConversorTemperatura() {
  // Estados
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Evento: enviar el formulario
  const convertir = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setResultado(null);
    setError(null);

    const limpio = texto.trim().replace(',', '.');

    if (limpio === '') {
      setError('Introduce una temperatura en grados Celsius.');
      return;
    }

    const celsius = Number(limpio);

    if (!Number.isFinite(celsius)) {
      setError('El valor introducido no es un número válido.');
      return;
    }

    if (celsius < -273.15) {
      setError('No puede haber una temperatura inferior al cero absoluto (-273,15 °C).');
      return;
    }

    const fahrenheit = redondear(celsiusAFahrenheit(celsius));
    setResultado(`${redondear(celsius)} °C = ${fahrenheit} °F`);
  };

  // Evento: limpiar el formulario
  const limpiar = () => {
    setTexto('');
    setResultado(null);
    setError(null);
  };

  return (
    <MarcoActividad ficha={ficha}>
      <form onSubmit={convertir} noValidate>
        <label htmlFor="temperatura-celsius">Temperatura en °C</label>
        <input
          id="temperatura-celsius"
          type="text"
          inputMode="decimal"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder="Ej.: 100"
        />

        <div>
          <button type="submit">Convertir</button>
          <button type="button" onClick={limpiar}>Limpiar</button>
        </div>
      </form>

      {error && <p role="alert">{error}</p>}
      {resultado && <p aria-live="polite"><strong>{resultado}</strong></p>}
    </MarcoActividad>
  );
}