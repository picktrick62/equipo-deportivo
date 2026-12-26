import { useState, useEffect, useRef } from 'react';

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const efectoEjecutado = useRef(false);

  useEffect(() => {
    if (efectoEjecutado.current) 
      return;
    
    efectoEjecutado.current = true;
    console.log('useEffect ejecutado en ItemListContainer');

    const itemStock = [
      { id: 1, nombre: 'Mancuernas ajustables 10 kg', precio: 45, categoria: 'Fuerza', emoji: '🏋️', stock: 0 },
      { id: 2, nombre: 'Colchoneta yoga premium', precio: 25, categoria: 'Yoga', emoji: '🧘', stock: 15 },
      { id: 3, nombre: 'Cuerda para saltar speed', precio: 12, categoria: 'Cardio', emoji: '🪢', stock: 20 },
      { id: 4, nombre: 'Balón de fútbol profesional', precio: 30, categoria: 'Deportes', emoji: '⚽', stock: 10 },
      { id: 5, nombre: 'Banda elástica de resistencia', precio: 8, categoria: 'Accesorios', emoji: '🎯', stock: 30 },
      { id: 6, nombre: 'Botella térmica 1 L', precio: 15, categoria: 'Accesorios', emoji: '🥤', stock: 25 },
      { id: 7, nombre: 'Guantes de boxeo', precio: 35, categoria: 'Fuerza', emoji: '🥊', stock: 6 },
      { id: 8, nombre: 'Tapete yoga antideslizante', precio: 22, categoria: 'Yoga', emoji: '🧘‍♀️', stock: 12 },
    ];

    const delay = setTimeout(() => {
      setItems(itemStock);
      setLoading(false);
    }, 2000);

    return() => clearTimeout(delay);

    /*  
      Se usa un array vacío [] porque el efecto solo debe ejecutarse tras el renderizado inicial del componente.
      Si se omitiera, el efecto correría tras cada renderizado, reprogramando el temporizador en cada renderizado.
    */

  }, []);

  if (loading) {
    return <p className="item-list-loading">Cargando productos...</p>;
  }

  return (
    <section className="item-list-container">
      <header className="item-list-header">
        <h2 className="item-list-greeting">{greeting}</h2>
        <p className="item-list-subtitle">
          {items.length} productos disponibles · Explora nuestra selección
        </p>
      </header>

      <ul className="item-list-grid">
        {items.map((item) => (
          <li
            key={item.id}
            className="item-card"
            data-categoria={item.categoria}
          >
            <div className="item-card-image">
              <span
                className="item-card-emoji"
                role="img"
                aria-label={item.nombre}
              >
                {item.emoji}
              </span>
              <span className="item-card-category">{item.categoria}</span>
            </div>

            <div className="item-card-body">
              <h3 className="item-card-name">{item.nombre}</h3>
              <p className="item-card-stock">
                {item.stock > 0 ? `${item.stock} disponibles` : 'Sin stock'}
              </p>
              <div className="item-card-footer">
                <span className="item-card-price">${item.precio}</span>
                
                <button
                  type="button"
                  className="item-card-btn"
                  disabled={item.stock === 0}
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