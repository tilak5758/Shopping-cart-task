import ProductCard from "./ProductCard";

export default function ProductList({ products, quantities, onQuantityChange, onAddToCart }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card-wrapper">
          <ProductCard
            product={product}
            quantity={quantities[product.id]}
            onQuantityChange={quantity => onQuantityChange(product.id, quantity)}
            onAddToCart={() => onAddToCart(product.id)}
          />
        </div>
      ))}
    </div>
  );
}
