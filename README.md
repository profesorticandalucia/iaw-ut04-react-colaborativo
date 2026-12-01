# IAW — UT.04 · Portal colaborativo React (20 alumnos)

**Objetivo:** construir una única aplicación React + TypeScript a partir de **20 componentes independientes**, cada uno responsabilidad de una persona. El profesor prepara la estructura y coordina las integraciones; el alumnado programa una función del portal.

## 1. Requisitos

- Node.js compatible con Vite (recomendado Node.js 22.12 o posterior).
- Git, cuenta de GitHub y VS Code.
- Conexión a Internet solo necesaria para instalar paquetes y sincronizar GitHub.

## 2. Iniciar el proyecto

```bash
npm install
npm run dev
```

Abre la URL local que muestre Vite (habitualmente `http://localhost:5173`). Verás **20 tarjetas**. Cada una tiene nombre, apellidos, curso, enunciado, resultado esperado y una zona para implementar la función. Las tarjetas están conectadas desde `src/App.tsx`: **no es necesario editar App.tsx**.

Comprobación de estructura:

```bash
npm run check:components
npm run build
```

`check:components` detecta archivos ausentes o exportaciones rotas y avisa si todavía hay componentes pendientes. **El aviso PENDIENTE no equivale a error estructural.** `npm run build` detecta errores de TypeScript.

## 3. Organización y reparto

El profesor asigna un número (01–20). Consulta `ASIGNACIONES.csv` para escribir el nombre de cada estudiante. No es necesario subir a GitHub la hoja con nombres completos: úsala de forma interna cuando proceda.

| N.º | Archivo asignado en `src/componentes/` | Función |
|---|---|---|
| 01 | `01_SaludoPersonalizado.tsx` | Saludo personalizado |
| 02 | `02_ContadorInteractivo.tsx` | Contador interactivo |
| 03 | `03_SemaforoEstados.tsx` | Semáforo de estados |
| 04 | `04_CalculadoraSencilla.tsx` | Calculadora básica |
| 05 | `05_ConversorTemperatura.tsx` | Conversor de temperatura |
| 06 | `06_CalculadoraIVA.tsx` | Calculadora de IVA |
| 07 | `07_ListaTareas.tsx` | Lista de tareas |
| 08 | `08_BuscadorAsignaturas.tsx` | Buscador de asignaturas |
| 09 | `09_SelectorTema.tsx` | Selector de tema |
| 10 | `10_EncuestaRapida.tsx` | Encuesta rápida |
| 11 | `11_CalculadoraMedia.tsx` | Media de calificaciones |
| 12 | `12_GeneradorIniciales.tsx` | Generador de iniciales |
| 13 | `13_ControlAsistencia.tsx` | Registro de asistencia |
| 14 | `14_CronometroEstudio.tsx` | Temporizador manual de estudio |
| 15 | `15_TablaMultiplicar.tsx` | Tabla de multiplicar |
| 16 | `16_ValidadorClave.tsx` | Validador de contraseña |
| 17 | `17_CarritoMaterial.tsx` | Carrito de material |
| 18 | `18_AgendaSemanal.tsx` | Agenda semanal |
| 19 | `19_IndicadorProgreso.tsx` | Indicador de progreso |
| 20 | `20_ClasificadorEdad.tsx` | Clasificador de edades |

## 4. Instrucciones para el alumnado

1. Abre **solo** el archivo `.tsx` que te corresponda en `src/componentes/`.
2. Sustituye los valores vacíos de `nombre`, `apellidos` y `curso` en la constante `ficha`.
3. Lee el **enunciado**, el **resultado esperado** y la **pista técnica**, visibles en tu tarjeta desde el primer día.
4. Dentro de la función exportada, declara los estados y manejadores de eventos necesarios, y sustituye `<div className="pendiente">…</div>` por la interfaz que resuelva la tarea.
5. Mantén `MarcoActividad` alrededor de tu resultado: garantiza que se sigan viendo tu identificación, instrucciones y el resultado desarrollado.
6. Comprueba en tu navegador que funciona e incluye evidencia visual en tu Pull Request.
7. **No cambies** el nombre del archivo, la exportación `default`, `App.tsx`, `src/comun/` ni el código de otra persona.

### Ejemplo de cambio mínimo (solo como modelo)

```tsx
import { useState } from 'react';
import MarcoActividad from '../comun/MarcoActividad';
// ... conserva la constante ficha de tu archivo ...
export default function SaludoPersonalizado() {
  const [nombre, setNombre] = useState('');
  return (
    <MarcoActividad ficha={ficha}>
      <input value={nombre} onChange={e => setNombre(e.target.value)} aria-label="Nombre a saludar" />
      <p>Hola, {nombre || 'visitante'}.</p>
    </MarcoActividad>
  );
}
```

Es un **ejemplo parcial**: mantén los campos de identificación originales y adapta la funcionalidad al enunciado real.

## 5. GitHub: profesor

1. Crea un repositorio vacío en GitHub con un nombre como `iaw-ut04-react-colaborativo`. Se recomienda **privado** si va a incluir nombres y apellidos del alumnado.
2. Desde esta carpeta ejecuta (sustituye `USUARIO_O_ORGANIZACION`):

```bash
git init
git branch -M main
git add .
git commit -m "Estructura inicial: 20 componentes React"
git remote add origin https://github.com/USUARIO_O_ORGANIZACION/iaw-ut04-react-colaborativo.git
git push -u origin main
```

3. Concede acceso de colaboración a los 20 estudiantes o utiliza forks (con el método de ramas siguiente, los estudiantes requieren acceso de escritura para subir sus ramas al mismo repositorio).
4. Valora exigir Pull Requests y revisión antes de fusionar en `main`. La disponibilidad de algunas protecciones depende del tipo de repositorio y plan.
5. Integra los Pull Requests uno a uno. La página principal ya importa las 20 funciones: sus mejoras aparecerán automáticamente al recuperar `main`.

**Importante:** este ZIP **no crea por sí mismo el repositorio remoto**: el profesor debe publicarlo en una cuenta GitHub.

## 6. GitHub: cada estudiante

```bash
git clone https://github.com/USUARIO_O_ORGANIZACION/iaw-ut04-react-colaborativo.git
cd iaw-ut04-react-colaborativo
npm install
git switch -c alumno-07-lista-tareas
# Trabaja SOLO en el archivo correspondiente; el número 07 es un ejemplo.
npm run dev
# Tras comprobar el resultado:
npm run check:components
npm run build
git add src/componentes/07_ListaTareas.tsx
git commit -m "UT04: implementar componente 07 - lista de tareas"
git push -u origin alumno-07-lista-tareas
```

Luego entra en el repositorio web y crea un **Pull Request** de `alumno-07-lista-tareas` hacia `main`. El profesor revisará y fusionará si es correcto. Repite con tu número de componente, archivo y rama.

### Actualizar el proyecto cuando otros compañeros hayan terminado

Si no tienes modificaciones locales pendientes:

```bash
git switch main
git pull origin main
npm install
npm run dev
```

**No subas directamente a `main`** ni utilices `git push --force`. Para un cambio solicitado durante la revisión, actualiza tu rama y vuelve a subirla.

## 7. Cómo aparece una implementación

- En la copia local del estudiante, Vite actualiza la tarjeta al guardar el archivo (HMR).
- En el repositorio compartido, el componente queda en `main` **una vez fusionado el Pull Request**.
- En la copia local del resto, aparecerá al ejecutar `git pull origin main`.
- GitHub **no ejecuta ni publica una página automáticamente** por hacer push; la aplicación se ve con `npm run dev`, o habría que configurar un despliegue (no incluido).

## 8. Evaluación sugerida sobre 10 puntos

| Indicador | Puntos |
|---|---:|
| Funcionamiento correcto y casos límite del componente asignado | 4 |
| Uso de React (JSX, estado, eventos, renderizado) | 2 |
| Calidad del código, legibilidad y accesibilidad básica | 1,5 |
| Datos de identificación y respeto de la estructura del proyecto | 0,5 |
| Flujo Git/GitHub: rama, commits, Pull Request y comprobaciones | 2 |
| **Total** | **10** |

**Evidencias:** archivo TSX modificado, Pull Request individual, captura del funcionamiento y breve explicación de cómo se ha probado. La asociación con CE de RA5 se realizará después de revisar los CE oficiales y el instrumento de la unidad: **React en el cliente, por sí solo, no demuestra generación de documentos desde el servidor**.
