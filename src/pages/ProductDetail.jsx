import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import API_URL from '../api'
import { useCart } from '../context/CartContext'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import QuantityControl from '../components/QuantityControl'

function ProductDetail() {
  // get the product id from the url
  const { id } = useParams()
  const { addToCart, getQuantity } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // fetch again when id changes
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      setError('')
      try {
        const response = await axios.get(`${API_URL}/products/${id}`)
        if (!response.data) {
          setError('Product not found.')
        } else {
          setProduct(response.data)
        }
      } catch (error) {
        console.log(error)
        setError('Could not load this product. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  const quantity = getQuantity(product.id)

  return (
    <div>
      <Link to="/products" className="back-link">← Back to Products</Link>

      <div className="detail">
        <div className="detail-img">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">
          <p className="product-card-category">{product.category}</p>
          <h1>{product.title}</h1>
          {product.rating && (
            <p className="rating">
              Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
            </p>
          )}
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-desc">{product.description}</p>

          {/* Add to Cart button changes to – and + after adding */}
          {quantity === 0 ? (
            <button className="btn" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          ) : (
            <div className="detail-actions">
              <QuantityControl id={product.id} quantity={quantity} />
              <Link to="/cart" className="view-cart-link">View Cart</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
