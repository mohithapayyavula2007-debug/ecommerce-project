import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../api.js";

export default function CartItem({ item }) {
  const { setQty, removeItem } = useCart();
  return (
    <li className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item__img">
        <img src={item.image} alt={item.title} />
      </Link>
      <div className="cart-item__info">
        <Link to={`/product/${item.id}`} className="cart-item__title">
          {item.title}
        </Link>
        <span className="muted">{formatPrice(item.price)} each</span>
        <button className="link-btn" onClick={() => removeItem(item.id)}>
          Remove
        </button>
      </div>
      <div className="qty" aria-label="Quantity">
        <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
          −
        </button>
        <span>{item.qty}</span>
        <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity">
          +
        </button>
      </div>
      <strong className="cart-item__total">{formatPrice(item.price * item.qty)}</strong>
    </li>
  );
}
