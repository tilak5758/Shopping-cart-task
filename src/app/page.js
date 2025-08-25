"use client";
import { useState } from "react";
import { PRODUCTS } from "../lib/constants";
import { useCart } from "../hooks/useCart";
import ProductList from "../components/ProductList";
import ShoppingCart from "../components/ShoppingCart";
import ProgressBar from "../components/ProgressBar";

export default function ShoppingCartPage() {
  const cart = useCart();

  console.log("cart",cart)
  const [productQuantities, setProductQuantities] = useState(
    PRODUCTS.reduce((acc, product) => ({ ...acc, [product.id]: 1 }), {})
  );

  const handleQuantityChange = (productId, quantity) => {
    if (quantity >= 1) {
      setProductQuantities(prev => ({ ...prev, [productId]: quantity }));
    }
  };

  const handleAddToCart = (productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      cart.addToCart(product, productQuantities[productId]);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f3f3f3" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <header style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 36, fontWeight: "bold", marginBottom: 8 }}>
            Shopping Cart
          </h1>
        </header>

        <h2 style={{ color: "#666" }}>Products</h2>

        <ProductList
          products={PRODUCTS}
          quantities={productQuantities}
          onQuantityChange={handleQuantityChange}
          onAddToCart={handleAddToCart}
        />


        <h2 style={{ color: "#666",marginTop:"25px" }}>Cart Summray</h2>
        <ProgressBar
          current={cart.subtotal}
          target={1000}
          isComplete={cart.hasFreeGift}
        />


        <h2 style={{ color: "#666",marginTop:"25px",marginBottom:"0px" }}>{cart.items.length > 0 ? "Cart items" : ""}</h2>
        <ShoppingCart
          cartItems={cart.items}
          onUpdateQuantity={cart.updateQuantity}
          onRemoveItem={cart.removeFromCart}
        />
      </div>
    </div>
  );
}
