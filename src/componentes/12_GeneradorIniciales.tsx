import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';

const ficha = {
  numero: 12 as const,
  titulo: "Generador de iniciales",
  objetivo: "A partir del nombre y dos apellidos, generar las iniciales en mayúsculas.",
  esperado: "«Ana Pérez López» muestra «APL».",
  pista: "trim(), split(), charAt() y toUpperCase().",
  nombre: "Jose Luis",
  apellidos: "Lopez Fuentes",
  curso: "2.º ASIR",
};

export default function GeneradorIniciales() {
  const [nombre, setNombre] = useState(ficha.nombre);
  const [apellidos, setApellidos] = useState(ficha.apellidos);

  const texto = (nombre + " " + apellidos).trim();
  const palabras = texto.split(" ").filter(p => p !== "");
  const resultado = palabras.map(p => p.charAt(0).toUpperCase()).join("");

  return (
    <MarcoActividad ficha={ficha}>
      <div>
        <div style={{ marginBottom: "12px" }}>
          <label>Nombre: </label>
          <input
            type="text"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Ana"
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Apellidos: </label>
          <input
            type="text"
            value={apellidos}
            onChange={e => setApellidos(e.target.value)}
            placeholder="Pérez López"
          />
        </div>

        <div style={{ marginTop: "20px", fontSize: "1.4rem" }}>
          Iniciales: <strong>{resultado || "—"}</strong>
        </div>
      </div>
    </MarcoActividad>
  );
}