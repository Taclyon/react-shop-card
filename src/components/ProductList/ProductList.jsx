import "./ProductList.css";
import useFetch from "../../hooks/useFetch";
import ProductCard from "../ProductCard/ProductCard";
function ProductList() {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://fakestoreapi.com/products");

  if (loading) {
    return <h2 style={{ padding: "2rem" }}>Loading products...</h2>;
  }

  if (error) {
    return <h2 style={{ padding: "2rem" }}>Error: {error}</h2>;
  }

  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}

export default ProductList;
