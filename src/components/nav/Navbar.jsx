import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__logo">react-shop-card</div>

      <div className="navbar__actions">
        <button className="darkmode-btn">🌗</button>

        <div className="cart-icon">
          🛒
          <span className="cart-count">0</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
