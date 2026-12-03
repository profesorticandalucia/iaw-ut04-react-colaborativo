import { useState, type FormEvent } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// COMPONENTE 07 - Lista de tareas
// RESPONSABLE: alumno/a al que se asigne el número 07.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

type Tarea = {
  id: number;
  texto: string;
  completada: boolean;
};

const ficha = {
  numero: 7,
  titulo: "Lista de tareas",
  objetivo: "Permitir agregar tareas, marcarlas como completadas y eliminarlas.",
  esperado: "Tras añadir «Estudiar React», aparece en la lista, puede marcarse y borrarse.",
  pista: "useState con array y .map() con keys estables.",
  nombre: 'Guillem',
  apellidos: 'Rodríguez Martínez',
  curso: '2.º ASIR',
};

export default function ListaTareas() {
  const [texto, setTexto] = useState('');
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [siguienteId, setSiguienteId] = useState(1);
  const [error, setError] = useState('');

  function agregarTarea(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const textoLimpio = texto.trim();

    if (!textoLimpio) {
      setError('Escribe una tarea antes de añadirla.');
      return;
    }

    const nuevaTarea: Tarea = {
      id: siguienteId,
      texto: textoLimpio,
      completada: false,
    };

    setTareas((prev) => [...prev, nuevaTarea]);
    setSiguienteId((prev) => prev + 1);
    setTexto('');
    setError('');
  }

  function alternarTarea(id: number) {
    setTareas((prev) =>
      prev.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  }

  function eliminarTarea(id: number) {
    setTareas((prev) => prev.filter((tarea) => tarea.id !== id));
  }

  const completadas = tareas.filter((t) => t.completada).length;

  return (
    <MarcoActividad ficha={ficha}>
      <form
        onSubmit={agregarTarea}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}
      >
        <label htmlFor="nueva-tarea-07" style={{ width: '100%', fontWeight: 600, fontSize: '0.9rem' }}>
          Nueva tarea
        </label>
        <input
          id="nueva-tarea-07"
          type="text"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            if (error) setError('');
          }}
          placeholder="Ej. Estudiar React"
          style={{ flex: 1, minWidth: '180px', margin: 0 }}
        />
        <button type="submit" style={{ margin: 0 }}>
          Añadir
        </button>
      </form>

      {error && (
        <p role="alert" style={{ color: '#b42318', fontSize: '0.88rem', margin: '8px 0 0' }}>
          {error}
        </p>
      )}

      <p style={{ fontSize: '0.88rem', color: '#59677a', margin: '12px 0 8px' }}>
        Total: <strong>{tareas.length}</strong> · Completadas: <strong>{completadas}</strong> · Pendientes:{' '}
        <strong>{tareas.length - completadas}</strong>
      </p>

      {tareas.length === 0 ? (
        <p style={{ color: '#5a6678', fontStyle: 'italic', margin: '8px 0 0' }}>
          No hay tareas todavía. Añade tu primera tarea arriba.
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'grid', gap: '8px' }}>
          {tareas.map((tarea) => (
            <li
              key={tarea.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '8px 12px',
                border: '1px solid #d5e0ee',
                borderRadius: '8px',
                background: tarea.completada ? '#f2f7f2' : '#fafcff',
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flex: 1,
                  cursor: 'pointer',
                  textDecoration: tarea.completada ? 'line-through' : 'none',
                  color: tarea.completada ? '#5a6678' : '#19243a',
                }}
              >
                <input
                  type="checkbox"
                  checked={tarea.completada}
                  onChange={() => alternarTarea(tarea.id)}
                  style={{ margin: 0 }}
                />
                <span>{tarea.texto}</span>
              </label>

              <button
                type="button"
                onClick={() => eliminarTarea(tarea.id)}
                aria-label={`Eliminar tarea ${tarea.texto}`}
                style={{ background: '#b42318', borderColor: '#b42318', margin: 0, padding: '6px 10px' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </MarcoActividad>
  );
}