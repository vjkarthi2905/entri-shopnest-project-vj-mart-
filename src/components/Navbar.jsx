import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          VJ Mart
        </Link>

        <div className="navbar-right">
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          </nav>

          {/* cart icon stays visible on mobile too */}
          <NavLink to="/cart" className="cart-link" onClick={closeMenu}>
            <FaShoppingCart size={22} />
            {/* only show the number when cart has something */}
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>

          {/* menu button only shows on mobile */}
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
