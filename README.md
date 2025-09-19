# PF React — Gestor de Tareas (Entrega 2 - v2.0.0)

> **Estado:** Segunda entrega (parcial) — 40% de avance  
> **Tema:** App de tareas con **Context API**, **Rutas completas** y **Mockups locales** (sin `.env`, sin `fetch`)  
> **UI:** Material UI (MUI) con base responsiva

---

## 🎯 Objetivo de la entrega (consigna oficial)

- **Integración de Context API** para manejar estado global.
- **Implementación de rutas completas** con `react-router-dom`.
- **Implementación del mockup de la API** (solo datos locales; NO se usa `.env` ni llamadas `fetch`).
- **Avances en responsividad** (no obligatorio, suma puntos).

> Nota de consigna: Para esta cursada, **NO** se aceptan variables de entorno ni Fetch/axios en esta entrega intermedia.  
> Se trabaja **100% con mockups locales**.

---

## 🧱 Stack & librerías

- **React 18 + Vite**
- **React Router DOM v6**
- **Material UI (MUI)**
- **Context API + Hooks personalizados**

---

## 🗂️ Estructura del proyecto (resumen)

- **`TaskContext.jsx`**: estado global (`tasks`, `taskSelected`, `loading`) + acciones (p. ej., `toggleComplete`).  
  Simula carga con `setTimeout` y **lee de `mockup/`**.
- **`useTasksSelected.js`**: hook para obtener/gestionar el detalle por `:id`.
- **`TaskList / TaskDetail / TaskSearch / TaskNew`**: vistas principales.
- **`Navbar + MenuDrawer`**: navegación (como en la referencia de “libros” de clase).

---

## 🔌 Mockup de API (referencia)

> Se replica localmente la estructura de `https://api-tareas-bm.vercel.app/api/tareas`, **pero no se llama a la red**.

Ejemplo (`src/mockup/getTasksMockups.js`):

```js
export const getTasksMockups = [
  {
    _id: "67191238ff786418d90ce804",
    titulo: "Estudiar apis",
    descripcion: "Estudiar crud",
    fechaLimite: "2024-10-15T00:00:00.000Z",
    completada: false,
    prioridad: "alta",
    etiquetas: ["curso", "node"],
    __v: 0
  }

]

--------------------------------------------------------
##🧭 Rutas

/ → Home

/tareas → Listado (grid responsivo)

/tareas/:id → Detalle (usa useTasksSelected)

/tareas/buscar → Buscador en memoria

/tareas/nueva → Formulario mock (agrega en memoria)

* → 404
--------------------------------------------------------

##🧠 Context API (detalle)

Carga inicial fake con setTimeout(…, 500) desde getTasksMockups.

tasks: array global de tareas.

taskSelected: tarea activa para detalle / modales.

toggleComplete(id): muta completada en memoria.

Sin persistencia (acorde a consigna); para la entrega final se puede integrar backend real o storage local si lo permiten.

--------------------------------------------------------

##📱 Responsividad

MUI Grid (xs / sm / md / lg) para tarjetas.

Container + Typography para jerarquía visual.

Reset mínimo en styles/globals.css.

---------------------------------------------------------
##🧠Cómo correr el proyecto:

npm install

npm run dev

---------------------------------------------------------

##🛣️ Próximos pasos (para la Entrega Final Version 3.0.0)

Contenido esperado:

Aplicación completamente funcional, responsiva y bien estructurada.

Implementación de alertas con colores diferenciados.

Todo el código limpio, bien documentado y organizado.


--------------------------------------------------------
```
