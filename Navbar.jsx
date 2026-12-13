import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" aria-label="Stockroom home">
          Stockroom
        </Link>
        <nav className="navbar__links" aria-label="Main">
          <NavLink to="/" end>
            Shop
          </NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart
            <span className="badge" aria-label={`${count} items in cart`}>
              {count}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
