import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

// Componente 06 - Calculadora de IVA
// RESPONSABLE: alumno/a al que se asigne el número 06.
// IMPORTANTE: NO cambies el nombre exportado ni la ruta del fichero.
// Modifica SOLO este archivo. Puedes añadir estados, funciones y etiquetas JSX.

const ficha = {
  numero: 6,
  titulo: "Calculadora de IVA",
  objetivo: "Calcular precio final a partir de un importe base y un IVA seleccionable del 4 %, 10 % o 21 %.",
  esperado: "Precio 100 € e IVA 21 % producen 121,00 €; mostrar también el impuesto.",
  pista: "select, cálculos, toFixed(2) y validación.",
  nombre: 'Rocío',
  apellidos: 'García Belmonte',
  curso: '2.º ASIR',
};

export default function CalculadoraIVA() {
  const [baseImponible, setBaseImponible] = useState<string>('100');
  const [tipoIva, setTipoIva] = useState<number>(21);

  // Conversión a número con validación
  const baseNum = parseFloat(baseImponible) || 0;
  const cuotaIva = (baseNum * tipoIva) / 100;
  const total = baseNum + cuotaIva;

  return (
    <MarcoActividad ficha={ficha}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
        <div>
          <label htmlFor="base-imponible" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Base Imponible (€):
          </label>
          <input
            id="base-imponible"
            type="number"
            value={baseImponible}
            onChange={(e) => setBaseImponible(e.target.value)}
            placeholder="Introduce el importe"
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <div>
          <label htmlFor="tipo-iva" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Tipo de IVA (%):
          </label>
          <select
            id="tipo-iva"
            value={tipoIva}
            onChange={(e) => setTipoIva(Number(e.target.value))}
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value={4}>4 % (Superreducido)</option>
            <option value={10}>10 % (Reducido)</option>
            <option value={21}>21 % (General)</option>
          </select>
        </div>

        <div style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '6px', marginTop: '0.5rem' }}>
          <p style={{ margin: '0.25rem 0' }}><strong>Importe Base:</strong> {baseNum.toFixed(2)} €</p>
          <p style={{ margin: '0.25rem 0' }}><strong>Impuesto (IVA {tipoIva}%):</strong> {cuotaIva.toFixed(2)} €</p>
          <p style={{ margin: '0.25rem 0', fontSize: '1.1rem', color: '#2c3e50' }}>
            <strong>Precio Total:</strong> {total.toFixed(2)} €
          </p>
        </div>
      </div>
    </MarcoActividad>
  );
}