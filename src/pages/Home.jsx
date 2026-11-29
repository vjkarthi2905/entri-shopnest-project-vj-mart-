import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import API_URL from '../api'
import ProductGrid from '../components/ProductGrid'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // fetch products when page loads
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(`${API_URL}/products`)
        // show only first 5 products on home page
        setProducts(response.data.slice(0, 5))
      } catch (error) {
        console.log(error)
        setError('Could not load products. Please check your internet and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div>
      <section className="hero">
        <h1>Welcome to VJ Mart</h1>
        <p>Find the best products at the best prices, all in one place.</p>
        <Link to="/products" className="btn">Shop Now</Link>
      </section>

      <section>
        <h2 className="section-title">Featured Products</h2>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <ProductGrid products={products} />}
      </section>
    </div>
  )
}

export default Home
