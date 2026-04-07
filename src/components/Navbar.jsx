import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar({ user, setUser, onCartClick }) {
  const { count } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">ShopDrop</Link>

      <div className="navbar__links">
        <Link to="/" className="navbar__link">Home</Link>
        <Link to="/products" className="navbar__link">Products</Link>

        <button className="navbar__cart-btn" onClick={onCartClick}>
          🛒
          {count > 0 && <span className="navbar__cart-badge">{count}</span>}
        </button>

        {user ? (
          <div className="navbar__user">
            <img src={user.picture} alt={user.name} className="navbar__avatar" />
            <span className="navbar__username">{user.name?.split(' ')[0]}</span>
            <button className="navbar__logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="navbar__login-btn">Login</Link>
        )}
      </div>
    </nav>
  )
}