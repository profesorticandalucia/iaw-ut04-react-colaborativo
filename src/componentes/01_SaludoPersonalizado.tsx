import { useState, type FormEvent } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 01 - Saludo personalizado
// RESPONSABLE: alumno/a al que se asigne el número 01.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 1,
  titulo: "Saludo personalizado",
  objetivo: "Introducir un nombre y mostrar un saludo que incluya ese nombre.",
  esperado: "Campo de nombre, botón «Saludar» y mensaje «Hola, Ana. ¡Bienvenida al portal!».",
  pista: "useState para guardar el texto y evento onClick.",
  nombre: 'Aaron',
  apellidos: 'Cruz Medrano',
  curso: '2.º ASIR',
};

export default function SaludoPersonalizado() {
  const [nombre, setNombre] = useState('');
  const [saludo, setSaludo] = useState('');
  const [error, setError] = useState('');

  // Valida el texto introducido y genera el saludo
  function manejarSaludo(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const nombreLimpio = nombre.trim();

    if (nombreLimpio === '') {
      setSaludo('');
      setError('Escribe un nombre antes de pulsar Saludar.');
      return;
    }

    if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/.test(nombreLimpio)) {
      setSaludo('');
      setError('El nombre debe contener letras.');
      return;
    }

    setError('');
    setSaludo(`Hola, ${nombreLimpio}. ¡Bienvenido/a al portal!`);
  }

  function limpiar() {
    setNombre('');
    setSaludo('');
    setError('');
  }

  return (
    <MarcoActividad ficha={ficha}>
      <form onSubmit={manejarSaludo}>
        <label htmlFor="nombre-saludo" style={{ display: 'block', fontWeight: 600, marginBottom: '4px' }}>
          Nombre:
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px' }}>
          <input
            id="nombre-saludo"
            type="text"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
              if (error) setError('');
            }}
            placeholder="Ej. Ana"
            maxLength={40}
          />
          <button type="submit">Saludar</button>
          <button type="button" onClick={limpiar}>Limpiar</button>
        </div>
      </form>

      {error && (
        <p role="alert" style={{ color: '#b42318', marginTop: '10px', marginBottom: 0 }}>
          {error}
        </p>
      )}

      {saludo && (
        <p
          style={{
            marginTop: '12px',
            marginBottom: 0,
            padding: '10px 12px',
            background: '#eef4ff',
            border: '1px solid #c9daf8',
            borderRadius: '8px',
            fontWeight: 600,
          }}
        >
          {saludo}
        </p>
      )}
    </MarcoActividad>
  );
}
