import { useCart } from '../context/CartContext'
import './Cart.css'

export default function Cart({ open, onClose }) {
  const { cart, removeFromCart, updateQty, total } = useCart()

  return (
    <>
      {open && <div className="cart-overlay" onClick={onClose} />}
      <div className={`cart-drawer ${open ? 'cart-drawer--open' : ''}`}>
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Your Cart</h2>
          <button className="cart-drawer__close" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-drawer__empty">
            <span className="cart-drawer__empty-icon">🛒</span>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <span className="cart-item__emoji">{item.emoji}</span>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__price">${item.price}</p>
                  </div>
                  <div className="cart-item__qty">
                    <button className="cart-item__qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                    <span className="cart-item__qty-num">{item.qty}</span>
                    <button className="cart-item__qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button className="cart-item__remove" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              ))}
            </div>
            <div className="cart-drawer__footer">
              <div className="cart-drawer__total">
                <span className="cart-drawer__total-label">Total</span>
                <span className="cart-drawer__total-amount">${total.toFixed(2)}</span>
              </div>
              <button className="cart-drawer__checkout-btn">Checkout</button>
            </div>
          </>
        )}
      </div>
    </>
  )
}