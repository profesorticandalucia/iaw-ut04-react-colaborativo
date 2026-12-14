import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 10 - Encuesta rápida
// RESPONSABLE: alumno/a al que se asigne el número 10.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 10,
  titulo: "Encuesta rápida",
  objetivo: "Permitir votar por una de tres herramientas (GitHub, VS Code o React) y mostrar votos acumulados.",
  esperado: "Cada clic suma un voto y muestra los totales; un botón reinicia la encuesta.",
  pista: "Estado de objeto y actualización inmutable.",
  nombre: 'Alejandro',
  apellidos: 'Carrique Gallego',
  curso: '2.º ASIR',
};

const herramientas = ['GitHub', 'VS Code', 'React'] as const;

type Herramienta = (typeof herramientas)[number];
type Votos = Record<Herramienta, number>;

const votosIniciales: Votos = { GitHub: 0, 'VS Code': 0, React: 0 };

export default function EncuestaRapida() {
  const [votos, setVotos] = useState<Votos>(votosIniciales);

  const total = herramientas.reduce((suma, herramienta) => suma + votos[herramienta], 0);

  // Se crea un objeto nuevo a partir del anterior (actualización inmutable).
  const votar = (herramienta: Herramienta) => {
    setVotos((anteriores) => ({ ...anteriores, [herramienta]: anteriores[herramienta] + 1 }));
  };

  const reiniciar = () => setVotos(votosIniciales);

  return (
    <MarcoActividad ficha={ficha}>
      <p>¿Cuál es tu herramienta favorita?</p>
      <ul>
        {herramientas.map((herramienta) => {
          const porcentaje = total === 0 ? 0 : Math.round((votos[herramienta] / total) * 100);
          return (
            <li key={herramienta}>
              <button type="button" onClick={() => votar(herramienta)}>
                Votar {herramienta}
              </button>{' '}
              <strong>{votos[herramienta]}</strong> {votos[herramienta] === 1 ? 'voto' : 'votos'} ({porcentaje} %){' '}
              <progress
                value={votos[herramienta]}
                max={total || 1}
                aria-label={`Porcentaje de votos de ${herramienta}`}
              />
            </li>
          );
        })}
      </ul>
      <p role="status">Votos totales: <strong>{total}</strong></p>
      <button type="button" onClick={reiniciar} disabled={total === 0}>
        Reiniciar encuesta
      </button>
    </MarcoActividad>
  );
}
