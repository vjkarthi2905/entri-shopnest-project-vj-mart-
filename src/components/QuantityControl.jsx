import { useCart } from '../context/CartContext'

// the – qty + buttons, used in product card, product detail and cart page
function QuantityControl({ id, quantity }) {
  const { increaseQuantity, decreaseQuantity } = useCart()

  return (
    <div className="quantity-box">
      <button onClick={() => decreaseQuantity(id)}>–</button>
      <span>{quantity}</span>
      <button onClick={() => increaseQuantity(id)}>+</button>
    </div>
  )
}

export default QuantityControl
