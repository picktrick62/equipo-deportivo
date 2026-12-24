import useState from 'react';

const [items, setItems] = useState([]);
const [loading, setLoading] = useState(true);


const productos = [
  { id: 1, nombre: 'Mancuernas ajustables 10 kg', precio: 45, categoria: 'Fuerza', emoji: '🏋️', stock: 8 },
  { id: 2, nombre: 'Colchoneta yoga premium', precio: 25, categoria: 'Yoga', emoji: '🧘', stock: 15 },
  { id: 3, nombre: 'Cuerda para saltar speed', precio: 12, categoria: 'Cardio', emoji: '🪢', stock: 20 },
  { id: 4, nombre: 'Balón de fútbol profesional', precio: 30, categoria: 'Deportes', emoji: '⚽', stock: 10 },
  { id: 5, nombre: 'Banda elástica de resistencia', precio: 8, categoria: 'Accesorios', emoji: '🎯', stock: 30 },
  { id: 6, nombre: 'Botella térmica 1 L', precio: 15, categoria: 'Accesorios', emoji: '🥤', stock: 25 },
  { id: 7, nombre: 'Guantes de boxeo', precio: 35, categoria: 'Fuerza', emoji: '🥊', stock: 6 },
  { id: 8, nombre: 'Mat yoga antideslizante', precio: 22, categoria: 'Yoga', emoji: '🧘‍♀️', stock: 12 },
];

function ItemListContainer({ greeting }) {
  return (
    <section className="item-list-container">
      <header className="item-list-header">
        <h2 className="item-list-greeting">{greeting}</h2>
        <p className="item-list-subtitle">
          {productos.length} productos disponibles · Explorá nuestra selección
        </p>
      </header>

      <ul className="item-list-grid">
        {productos.map((producto) => (
          <li
            key={producto.id}
            className="item-card"
            data-categoria={producto.categoria}
          >
            <div className="item-card-image">
              <span
                className="item-card-emoji"
                role="img"
                aria-label={producto.nombre}
              >
                {producto.emoji}
              </span>
              <span className="item-card-category">{producto.categoria}</span>
            </div>

            <div className="item-card-body">
              <h3 className="item-card-name">{producto.nombre}</h3>
              <p className="item-card-stock">
                {producto.stock > 0 ? `${producto.stock} disponibles` : 'Sin stock'}
              </p>
              <div className="item-card-footer">
                <span className="item-card-price">${producto.precio}</span>
                <button
                  type="button"
                  className="item-card-btn"
                  disabled={producto.stock === 0}
                >
                  Agregar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ItemListContainer;