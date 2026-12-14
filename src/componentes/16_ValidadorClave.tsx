import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 16 - Validador de contraseña
// RESPONSABLE: alumno/a al que se asigne el número 16.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 16,
  titulo: "Validador de contraseña",
  objetivo: "Comprobar una contraseña según longitud mínima 8, presencia de número y mayúscula (sin guardar ni enviar datos).",
  esperado: "«React2026» cumple los tres criterios; «abc» no los cumple.",
  pista: "Condicionales, expresiones regulares y lista de criterios.",
  nombre: 'Edwin', // TODO: escribe tu nombre
  apellidos: 'Chuyari Castillo', // TODO: escribe tus dos apellidos
  curso: '2º ASIR', // TODO: por ejemplo, "2.º ASIR"
};

type Criterio = {
  id: string;
  texto: string;
  cumple: boolean;
};


export default function ValidadorClave() {
  // TODO 1: Completa los datos de identificación en «ficha».
  // TODO 2: Implementa aquí el estado y la lógica que necesites.
  const [clave, setClave] = useState('');
  const [visible, setVisible] = useState(false);

  // Lista de criterios, recalculada en cada cambio de «clave»
  const criterios: Criterio[] = [
    { id: 'longitud',  texto: 'Mínimo 8 caracteres',          cumple: clave.length >= 8 },
    { id: 'numero',    texto: 'Al menos un número',           cumple: /\d/.test(clave) },
    { id: 'mayuscula', texto: 'Al menos una letra mayúscula', cumple: /[A-ZÁÉÍÓÚÜÑ]/.test(clave) },
  ];

  const cumplidos = criterios.filter((c) => c.cumple).length;
  const esValida = cumplidos === criterios.length;
  const vacia = clave === '';

  // TODO 3: Sustituye el bloque «pendiente» por tu interfaz funcional.
  return (
    <MarcoActividad ficha={ficha}>
      <div>
        <label htmlFor="clave-16">Escribe una contraseña para comprobarla:</label>
        <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0' }}>
          <input
            id="clave-16"
            type={visible ? 'text' : 'password'}
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            autoComplete="off"
            placeholder="Ej.: React2026"
          />
          <button type="button" onClick={() => setVisible(!visible)}>
            {visible ? 'Ocultar' : 'Mostrar'}
          </button>
          <button type="button" onClick={() => setClave('')} disabled={vacia}>
            Limpiar
          </button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {criterios.map((c) => (
            <li key={c.id}>
              {vacia ? '⚪' : c.cumple ? '✅' : '❌'} {c.texto}
            </li>
          ))}
        </ul>

        <p aria-live="polite">
          <strong>
            {vacia
              ? 'Escribe algo para empezar.'
              : esValida
              ? '✅ Contraseña válida: cumple los 3 criterios.'
              : `❌ Contraseña no válida: cumple ${cumplidos} de ${criterios.length} criterios.`}
          </strong>
        </p>
      </div>
    </MarcoActividad>
  );
}
