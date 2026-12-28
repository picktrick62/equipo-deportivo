# Equipo deportivo 🏋️‍♂️

Tu nueva tienda para tu entrenamiento y bienestar en un solo lugar.

## Descripción
Aplicación web de e-commerce construida con React y Vite. Esta entrega incorpora:
- **Navbar** con categorías y `CartWidget`.
- **ItemListContainer** que simula la carga de productos (delay 2s) y delega el render a `ItemList`.
- **ItemList** que recorre el array con `.map()` y asigna `key={producto.id}`.
- **Item** como componente de presentación con props desestructuradas.
- Datos en `src/data/productos.js`.

Más adelante: filtrado por categorías, carrito funcional y checkout.

## Tecnologías
- React 19
- Vite
- JavaScript (JSX)
- HTML5 y CSS3
- `react-icons`
- Git y GitHub

## Estructura
src/
├── components/
│   ├── CartWidget.jsx
│   ├── Item.jsx
│   ├── ItemList.jsx
│   ├── ItemListContainer.jsx
│   └── Navbar.jsx
├── data/
│   └── productos.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx

## Cómo ejecutarlo
1. Clona el repositorio:
   ```bash
   git clone https://github.com/picktrick62/equipo-deportivo.git