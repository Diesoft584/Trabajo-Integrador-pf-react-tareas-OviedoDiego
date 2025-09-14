# PF React — Gestor de Tareas (Entrega 1 - v1.0.0)

## 📌 Descripción

Primera entrega del Proyecto Final de React.  
El objetivo es dejar lista la **estructura básica** del proyecto, con **primeros componentes**, **barra de navegación**, **rutas iniciales**, y la **configuración de librerías** que se van a usar.

## 🚀 Tecnologías utilizadas

- **React 18 + Vite** — para la base del proyecto.
- **React Router DOM v6** — para el enrutamiento.
- **Material UI (MUI)** — para la interfaz de usuario y estilos responsivos.
- **Node.js / npm** — gestor de dependencias y scripts.

## 📂 Estructura actual

src/
components/
Layout.jsx
pages/
Home.jsx
TasksPlaceholder.jsx
About.jsx
NotFound.jsx
routes/
Router.jsx
App.jsx
main.jsx

- `Layout.jsx`: Barra de navegación con Material UI.
- `Home.jsx`: Pantalla de inicio.
- `TasksPlaceholder.jsx`: Placeholder para el listado de tareas.
- `About.jsx`: Pantalla de descripción.
- `NotFound.jsx`: Página 404.
- `Router.jsx`: Rutas iniciales configuradas.
- `App.jsx` y `main.jsx`: montaje principal.

## ⚙️ Configuración inicial

- Se eliminaron archivos innecesarios del template de Vite (`src/assets/`, `App.css`, logos).
- Se creó archivo **.env** para la URL de la API (a usar en entregas siguientes):
  ```env
  VITE_API_URL=https://api-tareas-bm.vercel.app/api
  ```
- Se configuró **.gitignore**:
  ```
  node_modules/
  dist/
  .env
  ```

## ✅ Avance cumplido

- Proyecto inicializado con Vite.
- Librerías instaladas (React Router DOM, MUI).
- Barra de navegación implementada.
- Rutas iniciales: `/` (Home), `/tareas` (placeholder), `/acerca`, y `*` (404).
- Proyecto listo para comenzar con Context API y consumo de API en la segunda entrega.

## 📅 Próximos pasos (Entrega 2)

- Implementar Context API para el manejo global de tareas.
- Conectar con la API `https://api-tareas-bm.vercel.app/api/tareas`.
- Reemplazar el placeholder por listado real de tareas.
- Avanzar en responsividad y manejo de errores.

Autor: Oviedo Diego
