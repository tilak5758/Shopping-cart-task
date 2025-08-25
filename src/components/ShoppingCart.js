import CartItem from "./CartItem";

export default function ShoppingCart({ cartItems, onUpdateQuantity, onRemoveItem }) {
    const subtotal = cartItems
        .filter(item => item.product.id !== 99)
        .reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    if (cartItems?.length === 0 || (cartItems?.length === 1 && cartItems[0]?.product?.id === 99)) {
        return (
            <div className="empty-conatiner">
                <span>Your cart is empty.</span>
                <span>Add some Products to see them here!</span>
            </div>
        );
    }

    // ✅ Ensure free gift (id=99) is always the last item
    const sortedCart = [...cartItems].sort((a, b) => {
        if (a.product.id === 99) return 1;   // push free gift down
        if (b.product.id === 99) return -1;  // keep normal items above
        return 0;
    });

    return (
        <div style={{ marginTop: 32 }}>
            {sortedCart.map(item => (
                <CartItem
                    key={item.product.id}
                    item={item}
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemoveItem}
                />
            ))}
        </div>
    );
}
