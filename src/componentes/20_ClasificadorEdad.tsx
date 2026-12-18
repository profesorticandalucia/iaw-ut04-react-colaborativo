import { useState } from 'react';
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
  nombre: 'Manuel', 
  apellidos: 'Rubio Garcia', 
  curso: '2.º ASIR', 
};

export default function ClasificadorEdad() {
  const [edadTexto, setEdadTexto] = useState('');
  const [resultado, setResultado] = useState('');
  const [error, setError] = useState('');

  const clasificar = (e: React.FormEvent) => {
    e.preventDefault();
    setResultado('');
    setError('');

    if (edadTexto.trim() === '') {
      setError('Introduce una edad.');
      return;
    }

    const edad = Number(edadTexto);

    if (!Number.isInteger(edad)) {
      setError('La edad debe ser un número entero.');
      return;
    }
    if (edad < 0 || edad > 120) {
      setError('La edad debe estar entre 0 y 120.');
      return;
    }

    setResultado(edad < 18 ? 'Menor de edad' : 'Persona adulta');
  };

  return (
    <MarcoActividad ficha={ficha}>
      <form onSubmit={clasificar}>
        <label htmlFor="edad">Edad (0-120): </label>
        <input
          id="edad"
          type="number"
          value={edadTexto}
          onChange={(e) => setEdadTexto(e.target.value)}
        />
        <button type="submit">Clasificar</button>
      </form>

      {error && <p role="alert" style={{ color: 'crimson' }}>{error}</p>}
      {resultado && <p><strong>{resultado}</strong></p>}
    </MarcoActividad>
  );
}
