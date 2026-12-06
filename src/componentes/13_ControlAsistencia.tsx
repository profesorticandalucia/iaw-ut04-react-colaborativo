import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 13 - Registro de asistencia
// RESPONSABLE: alumno/a al que se asigne el número 13.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 13,
  titulo: "Registro de asistencia",
  objetivo: "Registrar presentes y ausentes a partir de un total fijo de 20 y mostrar el porcentaje de asistencia.",
  esperado: "Si hay 16 presentes, aparece 4 ausentes y 80 % de asistencia.",
  pista: "Estado numérico, límites entre 0 y 20 y cálculo porcentual.",
  nombre: 'ASAD ULLAH', // TODO: escribe tu nombre
  apellidos: 'CHAUDHARY', // TODO: escribe tus dos apellidos
  curso: '2.º ASIR', // TODO: por ejemplo, "2.º ASIR"
};

const TOTAL = 20;

export default function ControlAsistencia() {
  const [presentes, setPresentes] = useState<number>(0);
  const [entrada, setEntrada] = useState<string>('');
  const [mensaje, setMensaje] = useState<string>('');

  const ausentes = TOTAL - presentes;
  const porcentaje = (presentes / TOTAL) * 100;

  const sumar = () => {
    if (presentes >= TOTAL) {
      setMensaje('No puede haber más de 20 presentes.');
      return;
    }
    setPresentes(presentes + 1);
    setMensaje('');
  };

  const restar = () => {
    if (presentes <= 0) {
      setMensaje('No puede haber menos de 0 presentes.');
      return;
    }
    setPresentes(presentes - 1);
    setMensaje('');
  };

  const reiniciar = () => {
    setPresentes(0);
    setEntrada('');
    setMensaje('');
  };

  const aplicarValor = () => {
    if (entrada.trim() === '') {
      setMensaje('Escribe un número antes de aplicar.');
      return;
    }
    const valor = Number(entrada);
    if (!Number.isInteger(valor)) {
      setMensaje('Introduce un número entero válido.');
      return;
    }
    if (valor < 0 || valor > TOTAL) {
      setMensaje(`El valor debe estar entre 0 y ${TOTAL}.`);
      return;
    }
    setPresentes(valor);
    setMensaje('');
  };

  return (
    <MarcoActividad ficha={ficha}>
      <div>
        <p>Total de alumnado: <strong>{TOTAL}</strong></p>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          <button type="button" onClick={restar} aria-label="Restar un presente">− 1</button>
          <strong aria-live="polite">Presentes: {presentes}</strong>
          <button type="button" onClick={sumar} aria-label="Sumar un presente">+ 1</button>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          <label htmlFor="presentes-directo">Indicar presentes:</label>
          <input
            id="presentes-directo"
            type="number"
            min={0}
            max={TOTAL}
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            placeholder="0 - 20"
          />
          <button type="button" onClick={aplicarValor}>Aplicar</button>
          <button type="button" onClick={reiniciar}>Reiniciar</button>
        </div>

        {mensaje && <p role="alert" style={{ color: 'crimson' }}>{mensaje}</p>}

        <p>Ausentes: <strong>{ausentes}</strong></p>
        <p>Asistencia: <strong>{porcentaje.toFixed(0)} %</strong></p>

        <progress value={presentes} max={TOTAL} aria-label="Porcentaje de asistencia" />
      </div>
    </MarcoActividad>
  );
}