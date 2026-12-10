import { FaShoppingBag, FaShoppingCart, FaStore } from "react-icons/fa";

function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-brand">
        <FaStore />
        <span>Smart Shop</span>
      </div>

      <nav className="header-nav">
        <a href="#catalog">Каталог</a>
        <button className="cart-button" onClick={onCartClick}>
          <FaShoppingCart />
          <span>Кошик</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}

export default Header;
