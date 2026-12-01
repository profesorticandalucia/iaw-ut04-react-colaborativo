import fs from 'node:fs';
import path from 'node:path';
const base = path.resolve('src/componentes');
const items = [
  { numero: 1, archivo: "01_SaludoPersonalizado.tsx", exportacion: "SaludoPersonalizado" },
  { numero: 2, archivo: "02_ContadorInteractivo.tsx", exportacion: "ContadorInteractivo" },
  { numero: 3, archivo: "03_SemaforoEstados.tsx", exportacion: "SemaforoEstados" },
  { numero: 4, archivo: "04_CalculadoraSencilla.tsx", exportacion: "CalculadoraSencilla" },
  { numero: 5, archivo: "05_ConversorTemperatura.tsx", exportacion: "ConversorTemperatura" },
  { numero: 6, archivo: "06_CalculadoraIVA.tsx", exportacion: "CalculadoraIVA" },
  { numero: 7, archivo: "07_ListaTareas.tsx", exportacion: "ListaTareas" },
  { numero: 8, archivo: "08_BuscadorAsignaturas.tsx", exportacion: "BuscadorAsignaturas" },
  { numero: 9, archivo: "09_SelectorTema.tsx", exportacion: "SelectorTema" },
  { numero: 10, archivo: "10_EncuestaRapida.tsx", exportacion: "EncuestaRapida" },
  { numero: 11, archivo: "11_CalculadoraMedia.tsx", exportacion: "CalculadoraMedia" },
  { numero: 12, archivo: "12_GeneradorIniciales.tsx", exportacion: "GeneradorIniciales" },
  { numero: 13, archivo: "13_ControlAsistencia.tsx", exportacion: "ControlAsistencia" },
  { numero: 14, archivo: "14_CronometroEstudio.tsx", exportacion: "CronometroEstudio" },
  { numero: 15, archivo: "15_TablaMultiplicar.tsx", exportacion: "TablaMultiplicar" },
  { numero: 16, archivo: "16_ValidadorClave.tsx", exportacion: "ValidadorClave" },
  { numero: 17, archivo: "17_CarritoMaterial.tsx", exportacion: "CarritoMaterial" },
  { numero: 18, archivo: "18_AgendaSemanal.tsx", exportacion: "AgendaSemanal" },
  { numero: 19, archivo: "19_IndicadorProgreso.tsx", exportacion: "IndicadorProgreso" },
  { numero: 20, archivo: "20_ClasificadorEdad.tsx", exportacion: "ClasificadorEdad" },
];
let errores = 0;
for (const item of items) {
  const ruta = path.join(base, item.archivo);
  if (!fs.existsSync(ruta)) { console.error(`FALTA: ${ruta}`); errores++; continue; }
  const contenido = fs.readFileSync(ruta, 'utf8');
  if (!contenido.includes(`export default function ${item.exportacion}`)) { console.error(`EXPORTACIÓN INCORRECTA: ${item.archivo}`); errores++; }
  if (!contenido.includes('nombre:') || !contenido.includes('apellidos:') || !contenido.includes('curso:')) { console.error(`FALTAN DATOS DEL ALUMNO: ${item.archivo}`); errores++; }
  if (contenido.includes('Funcionalidad pendiente de desarrollar.')) console.warn(`PENDIENTE de implementar: componente ${item.numero}`);
}
console.log(`Verificados ${items.length} archivos. Errores estructurales: ${errores}.`);
process.exitCode = errores ? 1 : 0;
