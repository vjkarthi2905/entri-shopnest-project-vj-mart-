import { createContext, useContext, useState } from 'react'

// cart data is stored here so any component can use it
const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    // check if product is already in cart
    const existing = cartItems.find((item) => item.id === product.id)

    if (existing) {
      // already there, so just increase quantity
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      )
    } else {
      // new product, add with quantity 1
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  function increaseQuantity(id) {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  function decreaseQuantity(id) {
    const item = cartItems.find((item) => item.id === id)

    // if quantity is 1 and user clicks minus, remove the item
    if (item.quantity === 1) {
      removeFromCart(id)
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      )
    }
  }

  function clearCart() {
    setCartItems([])
  }

  // how many of this product are in the cart (0 if not added yet)
  function getQuantity(id) {
    const item = cartItems.find((item) => item.id === id)
    return item ? item.quantity : 0
  }

  // total number of items for the navbar badge
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// custom hook so we dont have to write useContext(CartContext) everywhere
export function useCart() {
  return useContext(CartContext)
}
