import ProductCard from "./ProductCard";

export default function ProductList({ products, quantities, onQuantityChange, onAddToCart }) {
  return (
    
      
    <div style={{display : "flex",justifyContent:"space-between",alignContent:"center", gap:"5px"}}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={quantities[product.id]}
          onQuantityChange={quantity => onQuantityChange(product.id, quantity)}
          onAddToCart={() => onAddToCart(product.id)}
        />
      ))}
    </div>
  );
}
