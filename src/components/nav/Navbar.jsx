import './Navbar.css'
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ThemeContext } from '../ThemeContext/ThemeContext';

function Navbar({ isOpen, setIsCartOpen }) {
  const { cart } = useContext(CartContext);
  const { toggleTheme } = useContext(ThemeContext);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        react-shop-card
      </div>

      <div className="navbar__actions">
        <button className="darkmode-btn" onClick={toggleTheme}>🌗</button>

        <div className="cart-icon" onClick={() =>setIsCartOpen(!isOpen)}>
          🛒
          <span className="cart-count">{totalItems}</span>
        </div>
      </div>
    </nav>
  );
}


export default Navbar;
