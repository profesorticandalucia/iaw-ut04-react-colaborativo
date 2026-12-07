import { useState } from 'react';
import type { FormEvent } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 15 - Tabla de multiplicar
// RESPONSABLE: alumno/a al que se asigne el número 15.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 15,
  titulo: "Tabla de multiplicar",
  objetivo: "Solicitar un entero de 1 a 10 y generar su tabla desde ×1 hasta ×10.",
  esperado: "Para 3 muestra «3 × 1 = 3» hasta «3 × 10 = 30».",
  pista: "Array.from(), .map(), validación y JSX.",
  nombre: 'Manuel',
  apellidos: 'Gabaldón Martínez',
  curso: '2.º ASIR',
};

const MINIMO = 1;
const MAXIMO = 10;

// Resultado de validar lo que escribe el usuario: o un número correcto o un mensaje de error.
type Validacion = { valido: true; numero: number } | { valido: false; error: string };

/** Comprueba que el texto sea un número entero entre MINIMO y MAXIMO. */
function validarEntrada(texto: string): Validacion {
  const limpio = texto.trim();
  if (limpio === '') {
    return { valido: false, error: 'Escribe un número antes de generar la tabla.' };
  }
  // Solo dígitos (con signo opcional): así se rechazan decimales como 2.5 o textos como "3a".
  if (!/^[+-]?\d+$/.test(limpio)) {
    return { valido: false, error: 'Debe ser un número entero, sin decimales ni letras.' };
  }
  const numero = Number(limpio);
  if (numero < MINIMO || numero > MAXIMO) {
    return { valido: false, error: `El número debe estar entre ${MINIMO} y ${MAXIMO}.` };
  }
  return { valido: true, numero };
}

/** Genera las 10 filas de la tabla: [1, 2, …, 10] → «n × i = resultado». */
function generarTabla(numero: number): { multiplicador: number; resultado: number }[] {
  return Array.from({ length: 10 }, (_, indice) => {
    const multiplicador = indice + 1;
    return { multiplicador, resultado: numero * multiplicador };
  });
}

export default function TablaMultiplicar() {
  const [entrada, setEntrada] = useState('');
  const [numero, setNumero] = useState<number | null>(null);
  const [error, setError] = useState('');

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault(); // Evita que el formulario recargue la página.
    const validacion = validarEntrada(entrada);
    if (validacion.valido) {
      setNumero(validacion.numero);
      setError('');
    } else {
      setNumero(null);
      setError(validacion.error);
    }
  }

  function limpiar() {
    setEntrada('');
    setNumero(null);
    setError('');
  }

  const filas = numero === null ? [] : generarTabla(numero);

  return (
    <MarcoActividad ficha={ficha}>
      <form onSubmit={manejarEnvio} noValidate>
        <label htmlFor="tabla-numero"><strong>Número (de {MINIMO} a {MAXIMO}):</strong></label>{' '}
        <input
          id="tabla-numero"
          type="text" // Con type="number" el navegador vacía textos como "abc" y no podríamos dar un mensaje preciso.
          inputMode="numeric" // En el móvil muestra el teclado numérico.
          autoComplete="off"
          placeholder="Ej.: 3"
          value={entrada}
          onChange={(evento) => setEntrada(evento.target.value)}
          aria-invalid={error !== ''}
          aria-describedby={error ? 'tabla-error' : undefined}
          style={{ width: '6em' }}
        />
        <button type="submit">Generar tabla</button>
        <button type="button" onClick={limpiar}>Limpiar</button>
      </form>

      {error && (
        <p id="tabla-error" role="alert" style={{ color: '#b3261e', fontWeight: 600, margin: '8px 4px' }}>
          ⚠ {error}
        </p>
      )}

      <div aria-live="polite">
        {numero !== null && (
          <>
            <h3 style={{ fontSize: '1rem', margin: '12px 4px 6px' }}>Tabla del {numero}</h3>
            <ol style={{ listStyle: 'none', padding: 0, margin: '0 4px', columns: 2, columnGap: '24px', fontFamily: 'ui-monospace, Consolas, monospace' }}>
              {filas.map(({ multiplicador, resultado }) => (
                <li key={multiplicador} style={{ padding: '3px 0', borderBottom: '1px solid #e3e9f3' }}>
                  {numero} × {multiplicador} = <strong>{resultado}</strong>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </MarcoActividad>
  );
}
