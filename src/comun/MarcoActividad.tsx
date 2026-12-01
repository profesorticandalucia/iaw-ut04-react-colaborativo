import type { ReactNode } from 'react';

export type FichaActividad = {
  numero: number;
  titulo: string;
  objetivo: string;
  esperado: string;
  pista: string;
  nombre: string;
  apellidos: string;
  curso: string;
};

export default function MarcoActividad({ ficha, children }: { ficha: FichaActividad; children: ReactNode }) {
  const completa = Boolean(ficha.nombre.trim() && ficha.apellidos.trim() && ficha.curso.trim());
  return (
    <article className="tarjeta" aria-labelledby={`titulo-${ficha.numero}`}>
      <header className="tarjeta-cabecera">
        <span className="numero">Componente {String(ficha.numero).padStart(2, '0')}</span>
        <h2 id={`titulo-${ficha.numero}`}>{ficha.titulo}</h2>
      </header>
      <div className="identificacion">
        <span><strong>Nombre:</strong> {ficha.nombre || 'PENDIENTE DE RELLENAR'}</span>
        <span><strong>Apellidos:</strong> {ficha.apellidos || 'PENDIENTE DE RELLENAR'}</span>
        <span><strong>Curso:</strong> {ficha.curso || 'PENDIENTE DE RELLENAR'}</span>
      </div>
      <details className="enunciado" open={!completa}>
        <summary>Enunciado y resultado esperado</summary>
        <p><strong>Debes hacer:</strong> {ficha.objetivo}</p>
        <p><strong>Resultado esperado:</strong> {ficha.esperado}</p>
        <p><strong>Pista técnica:</strong> {ficha.pista}</p>
      </details>
      <section className="resultado" aria-label={`Resultado de ${ficha.titulo}`}>
        {children}
      </section>
    </article>
  );
}
