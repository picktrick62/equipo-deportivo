import { useState } from 'react';

function Item({ nombre, precio, categoria, imagen, stock, emoji }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="item-card" data-categoria={categoria}>
      <div className="item-card-image">
        {imgError ? (
          <span className="item-card-emoji" role="img" aria-label={nombre}>
            {emoji}
          </span>
        ) : (
          <img
            src={imagen}
            alt={nombre}
            className="item-card-img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <span className="item-card-category">{categoria}</span>
      </div>

      <div className="item-card-body">
        <h3 className="item-card-name">{nombre}</h3>
        <p className="item-card-stock">
          {stock > 0 ? `${stock} disponibles` : 'Sin stock'}
        </p>
        <div className="item-card-footer">
          <span className="item-card-price">${precio}</span>
          <button
            type="button"
            className="item-card-btn"
            disabled={stock === 0}
            aria-label={`Agregar ${nombre} al carrito`}
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}

export default Item;