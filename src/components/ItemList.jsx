import Item from './Item.jsx';

function ItemList({ productos = []}) {
    if (productos.length === 0) {
        return <p className="item-list-empty">No hay productos disponibles en este momento.</p>
    }

  return (
    <ul className="item-list-grid">
      {productos.map((producto) => (
        <li key={producto.id} className="item-list-item">
          <Item {...producto} />
        </li>
      ))}
    </ul>
  );
}

export default ItemList;