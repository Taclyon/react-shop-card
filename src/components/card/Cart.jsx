import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from './CartItem'
import "./Cart.css";

function Cart({ isOpen, setIsOpen }) {
  const { cart } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className={`cart ${isOpen ? "open" : ""}`}>
        <br/>
        <br/>
        <br/>
      <div className="cart-header">
        <h2>Itens </h2>
        <button onClick={() => setIsOpen(false)}>✖</button>
      </div>

      <div className="cart-items">
        {cart.length === 0 ? (
            <p>Your cart is empty</p>
        ) : (
            cart.map(item => (
                <CartItem key={item.id} item={item} />
            ))
        )}
      </div>

      <div className="cart-footer">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>

    </div>
  );
}

export default Cart;