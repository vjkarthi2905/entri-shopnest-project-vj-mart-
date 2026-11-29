import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'

const TAX_RATE = 0.08 // 8% tax estimate

function Cart() {
  const { cartItems, clearCart } = useCart()

  // calculate price of all items
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  function handleCheckout() {
    alert('Thank you for your order!')
    clearCart()
  }

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your cart is empty</h1>
        <p>Looks like you have not added anything yet.</p>
        <Link to="/products" className="btn">Go Shopping</Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="page-title">Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
        </div>

        <div className="summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn btn-full" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
