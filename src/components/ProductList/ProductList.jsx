import "./ProductList.css";
import ProductCard from "../ProductCard/ProductCard";
function ProductList() {
  const products = [
    {
      id: 1,
      title: "Laptop Pro X",
      price: 1299,
      image: "https://via.placeholder.com/300",
    },
    {
      id: 2,
      title: "Smartwatch Z",
      price: 299,
      image: "https://via.placeholder.com/300",
    },
    {
      id: 3,
      title: "Wireless Headphones",
      price: 199,
      image: "https://via.placeholder.com/300",
    },
    {
      id: 4,
      title: "Gaming Mouse",
      price: 89,
      image: "https://via.placeholder.com/300",
    },
  ];

  return (
    <>
      <section className="product-list">
        {products &&
          products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
      </section>
    </>
  );
}

export default ProductList;
