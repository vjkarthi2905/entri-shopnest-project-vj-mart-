import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import QuantityControl from './QuantityControl'

function ProductCard({ product }) {
  const { addToCart, getQuantity } = useCart()
  const quantity = getQuantity(product.id)

  return (
    <div className="product-card">
      {/* clicking the card opens the product detail page */}
      <Link to={`/products/${product.id}`} className="product-card-link">
        <div className="product-card-img">
          <img src={product.image} alt={product.title} />
        </div>
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-title">{product.title}</h3>
      </Link>

      <div className="product-card-bottom">
        <span className="price">${product.price.toFixed(2)}</span>
        {/* show Add to Cart first, after adding show – and + buttons */}
        {quantity === 0 ? (
          <button className="btn btn-full" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        ) : (
          <QuantityControl id={product.id} quantity={quantity} />
        )}
      </div>
    </div>
  )
}

export default ProductCard
