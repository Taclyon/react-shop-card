import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartItem({ item }) {

  const { removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />

      <div>
        <p>{item.title}</p>
        <p>${item.price} x {item.quantity}</p>
      </div>

      <button onClick={() => removeFromCart(item.id)}>
        ❌
      </button>
    </div>
  );
}

export default CartItem;