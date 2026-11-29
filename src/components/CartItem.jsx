import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import QuantityControl from './QuantityControl'

function CartItem({ item }) {
  const { removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />

      <div className="cart-item-info">
        <Link to={`/products/${item.id}`} className="cart-item-title">
          {item.title}
        </Link>
        <p className="price">${item.price.toFixed(2)}</p>
      </div>

      <QuantityControl id={item.id} quantity={item.quantity} />

      <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>

      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  )
}

export default CartItem
