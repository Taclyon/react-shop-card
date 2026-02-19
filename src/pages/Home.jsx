import Navbar from "../components/nav/Navbar"
import ProductList from "../components/ProductList/ProductList"
import { CartProvider } from "../components/context/CartContext"
import Cart from "../components/card/Cart"
import { useState } from "react"
import { ThemeProvider } from "../components/ThemeContext/ThemeContext"
function Home() {

  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <ThemeProvider>
    <CartProvider>
      <Navbar setIsCartOpen={setIsCartOpen} isOpen={isCartOpen}/>
      <ProductList />
      <Cart isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
    </CartProvider>
    </ThemeProvider>
  )
}

export default Home
