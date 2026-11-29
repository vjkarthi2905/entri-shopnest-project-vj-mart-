import { useEffect, useState } from 'react'
import axios from 'axios'
import API_URL from '../api'
import ProductGrid from '../components/ProductGrid'
import CategoryFilter from '../components/CategoryFilter'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // fetch products when page loads
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(`${API_URL}/products`)
        setProducts(response.data)
      } catch (error) {
        console.log(error)
        setError('Could not load products. Please check your internet and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // make a list of category names without repeating
  const categories = []
  products.forEach((product) => {
    if (!categories.includes(product.category)) {
      categories.push(product.category)
    }
  })

  // show all products or only the selected category
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <div>
      <h1 className="page-title">All Products</h1>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <ProductGrid products={filteredProducts} />
    </div>
  )
}

export default Products
