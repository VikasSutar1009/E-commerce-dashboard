import "../styles/Navbar.css";

function Navbar({ cartCount, setShowCart}) {
  return (
    <nav className="navbar">
      <h2>E-Commerce Dashboard</h2>

      <button 
      className="cart-badge"
      onClick={() => setShowCart(true)}
      >
       🛒 Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;