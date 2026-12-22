import { FaShoppingCart } from 'react-icons/fa';

function CartWidget({ count = 0 }) {
  return (
    <button
      className="cart-widget"
      aria-label={`Carrito con ${count} productos`}
      type="button"
    >
      <FaShoppingCart className="cart-widget-icon" />
      <span className="cart-widget-badge">{count}</span>
    </button>
  );
}

export default CartWidget;