import { useState, useEffect } from 'react';
import ItemList from './ItemList.jsx';
import { productos } from '../data/productos.js';

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(productos);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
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

      <ItemList productos={items} />
    </section>
  );
}

export default ItemListContainer;