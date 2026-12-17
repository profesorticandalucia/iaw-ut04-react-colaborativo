import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 09 - Selector de tema
// RESPONSABLE: alumno/a al que se asigne el número 09.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 9,
  titulo: "Selector de tema",
  objetivo: "Permitir elegir entre tres temas visuales (claro, oscuro y azul) en un recuadro.",
  esperado: "Al pulsar cada botón, cambian fondo y texto del panel de ejemplo.",
  pista: "Estado, estilos condicionales y accesibilidad.",
  nombre: 'Aitor',
  apellidos: '', // TODO: escribe tus dos apellidos
  curso: '2.º ASIR',
};

type Tema = 'claro' | 'oscuro' | 'azul';

const temas: Record<Tema, { fondo: string; texto: string }> = {
  claro:  { fondo: '#ffffff', texto: '#19243a' },
  oscuro: { fondo: '#1e1e2e', texto: '#cdd6f4' },
  azul:   { fondo: '#1a3a5c', texto: '#e0f0ff' },
};

export default function SelectorTema() {
  const [tema, setTema] = useState<Tema>('claro');

  return (
    <MarcoActividad ficha={ficha}>
      <div>
        {(Object.keys(temas) as Tema[]).map((t) => (
          <button key={t} onClick={() => setTema(t)} aria-pressed={tema === t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <div
        role="region"
        aria-label={`Panel con tema ${tema}`}
        style={{ background: temas[tema].fondo, color: temas[tema].texto, borderRadius: 10, padding: '20px', marginTop: 12 }}
      >
        <strong>Tema activo: {tema}</strong>
        <p>Este panel cambia de fondo y texto según el tema seleccionado.</p>
      </div>
    </MarcoActividad>
  );
}
