export default function CartItem({ item, onUpdateQuantity }) {
  const { product, quantity } = item;

  return (
    <div className={`cart-item ${product.id === 99 ? "free-gift-item" : ""}`}>
      <div className="cart-item-info">
        <div className="cart-item-name">{product.name}</div>
        <div className="cart-item-price">
          ₹{product.price} × {quantity} = ₹{product.price * quantity}
        </div>
      </div>

      <div className="cart-item-controls">
        {product.id !== 99 ? (
          <>
            <button
              className="cart-quantity-btn red"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            >
              −
            </button>
            <span className="cart-quantity">{quantity}</span>
            <button
              className="cart-quantity-btn green"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            >
              +
            </button>
          </>
        ) : (
          <span className="gift-label">FREE GIFT</span>
        )}
      </div>
    </div>
  );
}
