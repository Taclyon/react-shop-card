import "./ProductCard.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {


  const { addToCart } = useContext(CartContext)
  return (
  
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="price">${product.price}</p>

      <button 
      className="add-btn"
      onClick={()=>addToCart(product)}
      >Add to Cart</button>
    </div>
  
  );
}

export default ProductCard;