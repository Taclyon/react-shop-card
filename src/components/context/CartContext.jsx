import { createContext, useState, useEffect } from 'react'

export const CartContext = createContext();


export function CartProvider({ children }) {
    const [cart, setCart] = useState(()=>{
        const storedCart = localStorage.getItem("cart");

        return storedCart ? JSON.parse(storedCart) : [];
    });

    useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

    const addToCart = ( product ) => {
        const onProduct = cart.find(e=>e.id === product.id);

        if(onProduct){
            setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
        }else{
            setCart([...cart, {...product, quantity: 1}])
        }
    }

      const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}