// backend url comes from the .env file
// if it is not there, fake store api is used for testing
const API_URL = import.meta.env.VITE_API_URL || 'https://fakestoreapi.com'

export default API_URL
